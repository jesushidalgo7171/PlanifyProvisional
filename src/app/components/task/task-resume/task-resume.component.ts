import { Component, Input } from '@angular/core';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-resume',
  imports: [],
  templateUrl: './task-resume.component.html',
  styleUrl: './task-resume.component.css'
})
export class TaskResumeComponent {
  @Input()
  tarea:Task|undefined
}
