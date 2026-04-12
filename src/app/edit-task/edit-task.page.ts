import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../service/task.service';
import { AlarmService } from '../service/alarm.service';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-edit-task',
  templateUrl: './edit-task.page.html',
  imports: [IonicModule, FormsModule, CommonModule]
})
export class EditTaskPage implements OnInit {
  task!: Task;
  title = '';
  description = '';
  dateTime = '';

  constructor(private taskService: TaskService, private alarm: AlarmService, private route: ActivatedRoute, private router: Router) {}

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const tasks = await this.taskService.getTasks();
    this.task = tasks.find(t => t.id === id)!;
    this.title = this.task.title;
    this.description = this.task.description;
    this.dateTime = this.task.dateTime;
  }

  async save() {
    this.task.title = this.title;
    this.task.description = this.description;
    this.task.dateTime = this.dateTime;
    await this.taskService.editTask(this.task);
    await this.alarm.schedule(this.task);
    this.router.navigate(['/home']);
  }
}