import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

export interface Task {
  id: number;
  title: string;
  description: string;
  dateTime: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
    const data = await this.storage.get('tasks');
    if (!data) await this.storage.set('tasks', []);
  }

  async getTasks(): Promise<Task[]> {
    return (await this.storage.get('tasks')) || [];
  }

  async setTasks(tasks: Task[]) {
    await this.storage.set('tasks', tasks);
  }

  async addTask(task: Task) {
    const tasks = await this.getTasks();
    task.id = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
    tasks.push(task);
    await this.setTasks(tasks);
  }

  async editTask(task: Task) {
    const tasks = await this.getTasks();
    const updated = tasks.map(t => t.id === task.id ? task : t);
    await this.setTasks(updated);
  }

  async deleteTask(id: number) {
    const tasks = await this.getTasks();
    await this.setTasks(tasks.filter(t => t.id !== id));
  }
}