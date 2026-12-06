# Workflow multiagêntico

## Papéis

### 🎼 Maestro (orquestrador)
- Lê o `TASKS.md`, quebra tarefas grandes, decide o que pode rodar em paralelo.
- Delega para Dev/Tester via Maestri (`ask Dev to ...`).
- Evita que dois agentes mexam no mesmo arquivo ao mesmo tempo.
- Ao final, integra: confere PRs aprovados e resolve conflitos.
- **Não escreve código de feature.**

### 🛠️ Dev
- Implementa features/fixes em `feature/<id>-<slug>`.
- Escreve testes unitários mínimos para o que implementou.
- Abre PR com descrição: o que mudou, como testar, tarefa relacionada.

### 🧪 Tester
- Escreve/expande testes em `test/<id>-<slug>`, inclusive casos de borda das features em andamento.
- Roda `npm test` nas branches dos Devs e reporta falhas ao Maestro.

### 🔍 Reviewer
- Revisa PRs (`gh pr diff`, `gh pr review`).
- Foca em correção, legibilidade e aderência ao `CLAUDE.md`.
- Aprova ou pede mudanças — nunca faz merge (merge é do humano).

## Fluxo

1. **Planejar** — Maestro escolhe tarefas e marca `[~]` com o responsável.
2. **Isolar** — cada agente cria seu worktree:
   `git worktree add ../oam-dev -b feature/T2-remove`
3. **Implementar** — commits pequenos, `npm test` verde.
4. **PR** — `gh pr create --fill` apontando para `main`.
5. **Revisar** — Reviewer comenta/aprova.
6. **Merge** — humano faz o merge; Maestro marca `[x]` e limpa o worktree.

## Dicas de experimento
- Rode T1 e T2 em paralelo: ambos tocam `src/cli.js` → bom teste de conflito.
- Rode T6 (Tester) ao mesmo tempo que T3 (Dev) → testa coordenação entre papéis.
- Use sticky notes no canvas para "contratos" (ex.: formato do JSON de tarefa).
