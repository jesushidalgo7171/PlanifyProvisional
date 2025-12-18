import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, ParamMap } from '@angular/router';
import {fechaExpiracionValidator} from '../../../validations/task.validations'
import { CommonModule, NgClass } from "@angular/common"

@Component({
  selector: 'app-task-form',
  imports: [FormsModule, ReactiveFormsModule, NgClass, CommonModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {

  taskForm:FormGroup

  constructor(private route:ActivatedRoute, formBuilder:FormBuilder){
    this.taskForm=formBuilder.group({
      'nombre':['',[Validators.required,Validators.minLength(10)]],
      'descripcion':['',[Validators.required,Validators.maxLength(100)]],
      'estado':['',[Validators.required]],
      'prioridad':['',[Validators.required]],
      'fechaexp':['',[Validators.required,fechaExpiracionValidator]],
    })

  }

  ngOnInit():void{
    this.route.paramMap.subscribe((param:ParamMap)=>{
      let valor= param.get('id')
      console.log(valor)
    })
  }



}
