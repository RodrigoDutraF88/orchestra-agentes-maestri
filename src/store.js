import { readFileSync, writeFileSync, existsSync } from 'node:fs';

export class TaskStore {
  constructor(path = process.env.ORCHESTRA_DB ?? 'tasks.json') {
    this.path = path;
    this.tasks = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : [];
  }

  save() {
    writeFileSync(this.path, JSON.stringify(this.tasks, null, 2));
  }

  nextId() {
    return this.tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  }

  add(title) {
    if (typeof title !== 'string' || title.trim() === '') {
      throw new Error('Título não pode ser vazio');
    }
    const task = { id: this.nextId(), title, done: false };
    this.tasks.push(task);
    this.save();
    return task;
  }

  list() {
    return [...this.tasks];
  }

  complete(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new Error(`Tarefa ${id} não encontrada`);
    task.done = true;
    this.save();
    return task;
  }

  remove(id) {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) throw new Error(`Tarefa ${id} não encontrada`);
    const [removed] = this.tasks.splice(index, 1);
    this.save();
    return removed;
  }
}
