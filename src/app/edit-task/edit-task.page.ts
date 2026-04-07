import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../service/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-task',
  templateUrl: './edit-task.page.html',
  styleUrls: ['./edit-task.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class EditTaskPage implements OnInit {
  taskId!: number;
  task!: Task;
  title = '';
  description = '';

  constructor(private taskService: TaskService, private route: ActivatedRoute, private router: Router) {}

  async ngOnInit() {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    const tasks = await this.taskService.getTasks();
    this.task = tasks.find(t => t.id === this.taskId)!;
    this.title = this.task.title;
    this.description = this.task.description;
  }

  async saveTask() {
    this.task.title = this.title;
    this.task.description = this.description;
    await this.taskService.editTask(this.task);
    this.router.navigate(['/home']);
  }
}