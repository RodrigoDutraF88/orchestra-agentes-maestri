#!/usr/bin/env node
import { TaskStore } from './store.js';

const [cmd, ...args] = process.argv.slice(2);
const store = new TaskStore();

const format = (t) => `${String(t.id).padStart(3)}  [${t.done ? 'x' : ' '}]  ${t.title}`;

try {
  switch (cmd) {
    case 'add':
      console.log(format(store.add(args.join(' '))));
      break;
    case 'list':
      store.list().forEach((t) => console.log(format(t)));
      break;
    case 'done':
      console.log(format(store.complete(Number(args[0]))));
      break;
    case 'remove':
      console.log(format(store.remove(Number(args[0]))));
      break;
    default:
      console.log('Uso: cli.js <add "título" | list | done <id> | remove <id>>');
      process.exitCode = cmd ? 1 : 0;
  }
} catch (err) {
  console.error(`Erro: ${err.message}`);
  process.exitCode = 1;
}
