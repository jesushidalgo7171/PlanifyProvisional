import { Component } from '@angular/core';
import { estado, prioridad, Task } from '../../../models/task.model';
import { CommonModule } from '@angular/common';  

@Component({
  selector: 'app-task-list',
  imports: [
    CommonModule
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  Tarea:Task=new Task(1, "Estudiar angular", "hacer los retos propuestos",prioridad.alta, estado.pendiente,"27/11/2025","01/12/2025")
  Tarea2:Task=new Task(1, "Estudiar psp", "hacer los ejercicios",prioridad.alta, estado.completada,"27/11/2025","01/12/2025")
  Tarea3:Task=new Task(1, "Salir a la calle", "salir de tapeo con los colegas",prioridad.baja, estado.en_progreso,"27/11/2025","01/12/2025")
  Tarea4:Task=new Task(1, "Pasarme el Silksong", "terminarme el acto 3",prioridad.media, estado.en_progreso,"27/11/2025","01/12/2025")
  
  tareas:Task[]=[this.Tarea, this.Tarea2, this.Tarea3, this.Tarea4]
  tareasMostradas = [...this.tareas];

  filtrar(event:Event) {
    const input = event.target as HTMLInputElement; 
    const texto = input.value.toLowerCase();

    if (texto === "") {
      this.tareasMostradas = [...this.tareas];
      return;
    }

    this.tareasMostradas = this.tareas.filter(t =>
      t.nombre.toLowerCase().includes(texto)
    );
  }
}
