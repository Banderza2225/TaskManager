import { Component, OnInit } from '@angular/core';
import { Task, TaskService } from '../service/task.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class HomePage implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService, private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadTasks();
  }

  async loadTasks() {
    const storedTasks = await this.taskService.getTasks();
    if (storedTasks.length > 0) {
      this.tasks = storedTasks;
    } else {
      this.http.get<Task[]>('https://api.jsonblob.com/019d6910-7e3c-7785-9dab-aacc884be831').subscribe(async (data: any) => {
        const tasksFromApi: Task[] = data.tasks.map((t: any, i: number) => ({
          id: i +1 ,
          title: t.title,
          description: t.description,
          completed: t.completed || false
        }));
        for (let task of tasksFromApi) {
          await this.taskService.addTask(task);
        }
        this.tasks = tasksFromApi;
      });
    }
  }

  refresh() {
    this.loadTasks();
  }

  goToEdit(taskId: number) {
    this.router.navigate(['/edit-task', taskId]);
  }

  async deleteTask(taskId: number) {
    await this.taskService.deleteTask(taskId);
    this.refresh();
  }

  goToAdd() {
    this.router.navigate(['/add-task']);
  }


}