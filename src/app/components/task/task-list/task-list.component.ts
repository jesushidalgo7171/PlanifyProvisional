import { Component } from '@angular/core';
import { estado, prioridad, Task } from '../../../models/task.model';
import { CommonModule } from '@angular/common';  
import { FormsModule } from '@angular/forms';
import { TaskResumeComponent } from '../task-resume/task-resume.component';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule,FormsModule, TaskResumeComponent],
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

  valorInput=""
  url=""



  aumentarPrioridad(t:Task){
    if (t.prioridad==prioridad.baja){
      t.prioridad=prioridad.media;
    } else if (t.prioridad==prioridad.media) {
      t.prioridad=prioridad.alta
    }
  }

  disminuirPrioridad(t:Task) {
    if (t.prioridad === prioridad.alta)
      t.prioridad = prioridad.media;

    else if (t.prioridad === prioridad.media)
      t.prioridad = prioridad.baja;
  }

  cambiarEstado(t: Task) {
    if (t.estado === estado.pendiente)
      t.estado = estado.en_progreso;

    else if (t.estado === estado.en_progreso)
      t.estado = estado.completada;

    else if (t.estado === estado.completada)
      t.estado = estado.pendiente;
  }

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

  generarUrl(){
    let nrandom= Math.floor(Math.random()*10000)+1;
    this.url = `https://picsum.photos/200/300?random=numero_aleatorio${nrandom}` 
  
  }

}
