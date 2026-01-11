import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, estado, prioridad } from '../../../models/task.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-taskresume',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-resume.component.html',
  styleUrl: './task-resume.component.css'
})
export class TaskresumeComponent {

  prioridad = prioridad;
  estado = estado;

  @Input({ required: true })
  task!: Task;

  @Output() borrar = new EventEmitter<void>();
  @Output() subirPrioridad = new EventEmitter<void>();
  @Output() bajarPrioridad = new EventEmitter<void>();
  @Output() cambiarEstado = new EventEmitter<void>();

  onBorrar() {
    this.borrar.emit();
  }

  onSubirPrioridad() {
    this.subirPrioridad.emit();
  }

  onBajarPrioridad() {
    this.bajarPrioridad.emit();
  }

  onCambiarEstado() {
    this.cambiarEstado.emit();
  }
}
