import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // ← ¡Importante para *ngIf y ngClass!
import { TaskService } from '../../../services/task.service';
import { Task } from '../../../models/task.model';
import { fechaExpiracionValidator, prioridadValidaValidator, estadoValidoValidator } from '../../../validations/task.validations';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css'],
  imports: [
    CommonModule,          // ← Necesario para *ngIf, ngClass, etc.
    ReactiveFormsModule,   // ← Necesario para formGroup, formControlName
    RouterModule           // ← Necesario para routerLink
  ]
})

export class TaskformComponent implements OnInit {
  taskForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {
    this.taskForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      descripcion: ['', [Validators.required, Validators.maxLength(250)]],
      fecha: ['', [Validators.required, fechaExpiracionValidator]],
      estado: ['', [Validators.required, estadoValidoValidator]],
      prioridad: ['', [Validators.required, prioridadValidaValidator]]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        const taskId = +id;
        const task = this.taskService.tareas.find(t => t.id === taskId);
        if (task) {
          // Convertir fecha a formato ISO para datetime-local
          const fechaISO = new Date(task.fecha_expiracion).toISOString().slice(0, 16);
          this.taskForm.patchValue({
            nombre: task.nombre,
            descripcion: task.descripcion,
            fecha: fechaISO,
            estado: task.estado,
            prioridad: task.prioridad
          });
        }
      }
    });
  }

  onSubmit(): void {
  if (this.taskForm.valid) {
    const formValue = this.taskForm.value;
    const fechaExpiracion: string = formValue.fecha;

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      const taskId = +id;
      const index = this.taskService.tareas.findIndex(t => t.id === taskId);
      if (index !== -1) {
        this.taskService.tareas[index] = {
          ...this.taskService.tareas[index],
          nombre: formValue.nombre,
          descripcion: formValue.descripcion,
          fecha_expiracion: fechaExpiracion,
          estado: formValue.estado,
          prioridad: formValue.prioridad
        };
        this.taskService.tareasMostradas = [...this.taskService.tareas];
      }
    } else {
      const newId = this.taskService.tareas.length > 0
        ? Math.max(...this.taskService.tareas.map(t => t.id)) + 1
        : 1;

      const nuevaTarea = new Task(
        newId,
        formValue.nombre,
        formValue.descripcion,
        formValue.prioridad,
        formValue.estado,
        new Date().toISOString(),
        fechaExpiracion
      );


      this.taskService.tareas.push(nuevaTarea);
      this.taskService.tareasMostradas = [...this.taskService.tareas];
    }

    this.router.navigate(['/tasks']);
  }
}
}