import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService, Task } from '../service/task.service';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  imports: [IonicModule, CommonModule]
})
export class TaskDetailPage implements OnInit {
  task!: Task;

  constructor(private route: ActivatedRoute, private taskService: TaskService) {}

  async ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const tasks = await this.taskService.getTasks();
    this.task = tasks.find(t => t.id === id)!;
  }
}