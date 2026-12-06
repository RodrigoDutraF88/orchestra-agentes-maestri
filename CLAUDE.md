# Instruções para agentes

Este repositório é um sandbox de workflow multiagêntico. Leia `docs/WORKFLOW.md` antes de começar.

## Regras
- Nunca commite direto na `main`. Use `feature/<id>-<slug>`, `test/<id>-<slug>` ou `fix/<id>-<slug>`.
- Prefira trabalhar em um git worktree próprio (`git worktree add ../oam-<papel> -b <branch>`) para não colidir com outros agentes.
- Antes de abrir PR: `npm test` precisa passar.
- Atualize o status da sua tarefa em `TASKS.md` (`[ ]` → `[~]` em andamento → `[x]` concluída) e coloque seu papel ao lado.
- Mensagens de commit no formato Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `refactor:`).
- Mudanças pequenas e focadas: um PR por tarefa.

## Projeto
- Node.js 20+, sem dependências externas.
- Código em `src/`, testes em `test/` usando `node:test` e `node:assert/strict`.
- Persistência em JSON (`tasks.json` por padrão, ou o caminho em `ORCHESTRA_DB`).
