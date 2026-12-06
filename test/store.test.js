import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { TaskStore } from '../src/store.js';

const tempDb = () => join(mkdtempSync(join(tmpdir(), 'oam-')), 'tasks.json');

test('add cria tarefa com id incremental', () => {
  const store = new TaskStore(tempDb());
  assert.equal(store.add('a').id, 1);
  assert.equal(store.add('b').id, 2);
});

test('persiste entre instâncias', () => {
  const db = tempDb();
  new TaskStore(db).add('persistida');
  assert.deepEqual(new TaskStore(db).list().map((t) => t.title), ['persistida']);
});

test('complete marca como concluída', () => {
  const store = new TaskStore(tempDb());
  const { id } = store.add('x');
  assert.equal(store.complete(id).done, true);
});

test('complete com id inexistente lança erro', () => {
  const store = new TaskStore(tempDb());
  assert.throws(() => store.complete(99), /não encontrada/);
});

test('remove exclui tarefa existente e persiste', () => {
  const db = tempDb();
  const store = new TaskStore(db);
  const t1 = store.add('primeira');
  const t2 = store.add('segunda');

  const removed = store.remove(t1.id);
  assert.deepEqual(removed, t1);
  assert.deepEqual(store.list(), [t2]);
  assert.deepEqual(new TaskStore(db).list(), [t2]);
});

test('remove com id inexistente lança erro', () => {
  const store = new TaskStore(tempDb());
  assert.throws(() => store.remove(99), /Tarefa 99 não encontrada/);
});

test('add com título vazio ou apenas espaços lança erro', () => {
  const store = new TaskStore(tempDb());
  assert.throws(() => store.add(''), /Título não pode ser vazio/);
  assert.throws(() => store.add('   '), /Título não pode ser vazio/);
  assert.throws(() => store.add(), /Título não pode ser vazio/);
});
