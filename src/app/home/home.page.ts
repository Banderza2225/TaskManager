import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../service/task.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService, private http: HttpClient, private router: Router) {}

  ngOnInit() {
   
    this.load();
  }

  async load() {
    const stored = await this.taskService.getTasks();
    if (stored.length ) {
      this.tasks = stored;
    } else {
      this.loadAPI();
    }
  }

loadAPI() {
  this.http.get<any>('https://api.jsonblob.com/019d784f-e149-7a59-96a2-baff8de62330')
    .subscribe(async data => {
      const tasks = data.tasks || [];
      await this.taskService.setTasks(tasks);
      this.tasks = tasks;
    });
}


  refresh() { this.loadAPI(); }

  goAdd() { this.router.navigate(['/add-task']); }
  goEdit(id: number) { this.router.navigate(['/edit-task', id]); }
  goDetail(id: number) { this.router.navigate(['/task-detail', id]); }
  goSettings() { this.router.navigate(['/settings']); }

  async delete(id: number) {
    await this.taskService.deleteTask(id);
    this.load();
  }
}