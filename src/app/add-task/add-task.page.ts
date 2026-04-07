import { Component } from '@angular/core';
import { TaskService } from '../service/task.service';
import { Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonicModule} from '@ionic/angular';
@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  styleUrls: ['./add-task.page.scss'],
  standalone: true,
  imports: [ IonicModule,CommonModule, FormsModule]
})
export class AddTaskPage {
  title = '';
  description = '';

  constructor(private taskService: TaskService, private router: Router) {}

  async addTask() {
    if (this.title.trim() !== '') {
      await this.taskService.addTask({
        id: 0,
        title: this.title,
        description: this.description,
        completed: false
      });
      this.router.navigate(['/home']);
    }
  }
}