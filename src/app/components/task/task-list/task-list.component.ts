import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../services/task.service';
import { Task } from '../../../models/task.model';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskresumeComponent } from '../task-resume/task-resume.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, TaskresumeComponent],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {

  tareas: Task[] = [];

  constructor(public taskService: TaskService) {}

  ngOnInit(): void {
    this.tareas = this.taskService.tareasMostradas;
  }

  borrarTarea(tarea: Task) {
    this.taskService.tareas =
      this.taskService.tareas.filter(t => t !== tarea);

    this.taskService.tareasMostradas = [...this.taskService.tareas];
    this.tareas = this.taskService.tareasMostradas;
  }

  subirPrioridad(tarea: Task) {
    this.taskService.aumentarPrioridad(tarea);
  }

  bajarPrioridad(tarea: Task) {
    this.taskService.disminuirPrioridad(tarea);
  }

  cambiarEstado(tarea: Task) {
    this.taskService.cambiarEstado(tarea);
  }

  filtrar(event: Event) {
    this.taskService.filtrar(event);
    this.tareas = this.taskService.tareasMostradas;
  }
}
