import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const cliPath = resolve(__dirname, '../src/cli.js');

/** Cria um caminho temporário isolado para o arquivo ORCHESTRA_DB. */
export const tempDb = () => join(mkdtempSync(join(tmpdir(), 'oam-cli-')), 'tasks.json');

/** Executa o CLI com os argumentos informados usando o banco temporário. */
export function run(args = [], db = tempDb()) {
  const result = spawnSync(process.execPath, [cliPath, ...args], {
    env: { ...process.env, ORCHESTRA_DB: db },
    encoding: 'utf8',
  });
  return {
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
  };
}

test('add cria tarefa e imprime saída formatada', () => {
  const db = tempDb();
  const res = run(['add', 'Escrever testes'], db);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /1\s+\[ \]\s+Escrever testes/);
  assert.equal(res.stderr, '');
});

test('list vazio retorna saída vazia e exit 0', () => {
  const db = tempDb();
  const res = run(['list'], db);
  assert.equal(res.status, 0);
  assert.equal(res.stdout, '');
  assert.equal(res.stderr, '');
});

test('list com itens exibe todas as tarefas', () => {
  const db = tempDb();
  run(['add', 'Primeira'], db);
  run(['add', 'Segunda'], db);

  const res = run(['list'], db);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /1\s+\[ \]\s+Primeira/);
  assert.match(res.stdout, /2\s+\[ \]\s+Segunda/);
});

test('done marca tarefa como concluída', () => {
  const db = tempDb();
  run(['add', 'Concluir esta'], db);

  const res = run(['done', '1'], db);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /1\s+\[x\]\s+Concluir esta/);

  const listRes = run(['list'], db);
  assert.match(listRes.stdout, /1\s+\[x\]\s+Concluir esta/);
});

test('done com id inexistente escreve Erro: no stderr e sai com 1', () => {
  const db = tempDb();
  const res = run(['done', '999'], db);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /^Erro:/);
});

test('comando desconhecido exibe uso e sai com 1', () => {
  const db = tempDb();
  const res = run(['desconhecido'], db);
  assert.equal(res.status, 1);
  assert.match(res.stdout, /^Uso:/);
});

test('sem comando exibe uso e sai com 0', () => {
  const db = tempDb();
  const res = run([], db);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /^Uso:/);
});

test('remove de id existente remove tarefa e ela some do list', () => {
  const db = tempDb();
  run(['add', 'Primeira'], db);
  run(['add', 'Segunda'], db);

  const res = run(['remove', '1'], db);
  assert.equal(res.status, 0);
  assert.match(res.stdout, /1\s+\[ \]\s+Primeira/);

  const listRes = run(['list'], db);
  assert.equal(listRes.status, 0);
  assert.doesNotMatch(listRes.stdout, /Primeira/);
  assert.match(listRes.stdout, /2\s+\[ \]\s+Segunda/);
});

test('remove de id inexistente escreve Erro: no stderr e sai com 1', () => {
  const db = tempDb();
  const res = run(['remove', '999'], db);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /^Erro:/);
});

test('remove sem argumento converte undefined para NaN e sai com 1', () => {
  const db = tempDb();
  const res = run(['remove'], db);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /^Erro: Tarefa NaN não encontrada/);
});

test('remove com argumento não numérico converte para NaN e sai com 1', () => {
  const db = tempDb();
  const res = run(['remove', 'abc'], db);
  assert.equal(res.status, 1);
  assert.match(res.stderr, /^Erro: Tarefa NaN não encontrada/);
});

test('após remove, próximo add continua gerando ids corretos', () => {
  const db = tempDb();
  run(['add', 'Um'], db);
  run(['add', 'Dois'], db);
  run(['remove', '1'], db);

  const addRes = run(['add', 'Três'], db);
  assert.equal(addRes.status, 0);
  assert.match(addRes.stdout, /3\s+\[ \]\s+Três/);
});
