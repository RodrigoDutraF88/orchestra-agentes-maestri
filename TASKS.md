# Backlog

Legenda: `[ ]` aberta · `[~]` em andamento · `[x]` concluída — anote o papel responsável ao lado.

## Features
- [ ] T1 — Prioridade nas tarefas (`add "x" --priority high|medium|low`), exibida no `list`
- [x] T2 — Comando `remove <id>` (Dev — Forja)
- [~] T3 — Filtro `list --pending` / `list --done` (Dev — Forja)
- [ ] T4 — Data de criação (`createdAt`) em cada tarefa, exibida no `list`
- [ ] T5 — Comando `edit <id> "novo título"`

## Qualidade
- [x] T6 — Testes para o CLI (`src/cli.js`) usando `child_process` e um `ORCHESTRA_DB` temporário (Tester — Sonda)
- [~] T7 — Validar título vazio em `add` (erro amigável + exit code 1) (Dev — Forja)

## Docs
- [ ] T8 — Documentar todos os comandos do CLI no README
