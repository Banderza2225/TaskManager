import { Component } from '@angular/core';
import { TaskService } from '../service/task.service';
import { AlarmService } from '../service/alarm.service';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  imports: [IonicModule, FormsModule, CommonModule]
})
export class AddTaskPage {
  title = '';
  description = '';
  dateTime = '';

  constructor(private taskService: TaskService, private alarm: AlarmService, private router: Router) {}

  async add() {
    const task = { id: 0, title: this.title, description: this.description, dateTime: this.dateTime };
    await this.taskService.addTask(task);
    const tasks = await this.taskService.getTasks();
    const latest = tasks[tasks.length - 1];
    await this.alarm.schedule(latest);
    this.router.navigate(['/home']);
  }
}