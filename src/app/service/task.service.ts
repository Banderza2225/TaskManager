import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  constructor(private storage: Storage) {
    this.init();
  }

  private async init() {
    await this.storage.create();
    const tasks = await this.storage.get('tasks');
    if (!tasks) {
      await this.storage.set('tasks', []);
    }
  }

  async getTasks(): Promise<Task[]> {
    return (await this.storage.get('tasks')) || [];
  }

  async addTask(task: Task): Promise<void> {
    const tasks = await this.getTasks();
    task.id = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) +1 : 1;
    tasks.push(task);
    await this.storage.set('tasks', tasks);
  }

  async editTask(task: Task): Promise<void> {
    const tasks = await this.getTasks();
    const index = tasks.findIndex(t => t.id === task.id);
    if (index > -1) {
      tasks[index] = task;
      await this.storage.set('tasks', tasks);
    }
  }

  async deleteTask(taskId: number): Promise<void> {
    let tasks = await this.getTasks();
    tasks = tasks.filter(t => t.id !== taskId);
    await this.storage.set('tasks', tasks);
  }
}