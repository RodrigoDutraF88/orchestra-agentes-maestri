# Orchestra Agentes Maestri

Sandbox para testar um **workflow de desenvolvimento multiagêntico** com o [Maestri](https://maestri.app) — vários agentes (Claude Code, etc.) trabalhando em paralelo no mesmo repositório, coordenados por um agente maestro.

## Ideia

```
                ┌──────────────┐
                │   MAESTRO    │  planeja, quebra tarefas, delega, integra
                └──────┬───────┘
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
  ┌──────────┐   ┌──────────┐   ┌──────────┐
  │   DEV    │   │  TESTER  │   │ REVIEWER │
  │ feature/*│   │  test/*  │   │  revisa  │
  └──────────┘   └──────────┘   └──────────┘
```

- Cada agente trabalha em **sua própria branch / worktree**.
- A comunicação acontece pelo canvas do Maestri (mensagens + sticky notes) e pelo arquivo [`TASKS.md`](TASKS.md).
- Integração via Pull Request revisado pelo agente **Reviewer** e aprovado por você.

Detalhes dos papéis e do fluxo em [`docs/WORKFLOW.md`](docs/WORKFLOW.md).

## O app de exemplo

Um mini gerenciador de tarefas em Node.js **sem dependências** (`src/`), propositalmente pequeno, só para dar aos agentes algo real para implementar, testar e revisar.

```bash
npm test            # roda a suíte (node:test)
node src/cli.js add "Minha tarefa"
node src/cli.js list
node src/cli.js done 1
```

Requer Node.js 20+.

## Como testar o workflow

1. Abra o Maestri e crie um terminal para cada papel (Maestro, Dev, Tester, Reviewer) apontando para esta pasta.
2. Dê a cada agente o papel correspondente de `docs/WORKFLOW.md`.
3. Peça ao Maestro: *"Pegue as tarefas abertas do TASKS.md e distribua entre o time."*
4. Acompanhe as branches, PRs e o `TASKS.md` sendo atualizados.
