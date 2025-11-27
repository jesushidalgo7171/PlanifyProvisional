import { Component } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  Tareas:Task=new Task(1, "Estudiar angular", "hacer los retos propuestos",alta,'pendiente',"27/11/2025","01/12/2025")
}
