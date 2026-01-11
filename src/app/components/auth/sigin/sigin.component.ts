import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { restrictedWordsValidator } from '../../../validations/login.validator';
import { validadorCoincidenciaPassword } from '../../../validations/signin.validator';


@Component({
  selector: 'app-sigin',
  imports: [CommonModule,FormsModule, ReactiveFormsModule],
  templateUrl: './sigin.component.html',
  styleUrl: './sigin.component.css'
})


export class SinginComponent {
registerForm:FormGroup;

constructor (formBuilder:FormBuilder){

  
  this.registerForm = formBuilder.group({
    'username': ['', [Validators.required,Validators.minLength(10),restrictedWordsValidator(['admin','superadmin'])]],
    'firstName': ['', [Validators.required]],
    'lastName': ['', [Validators.required]],
    'email': ['', [Validators.required,Validators.email]],
    'password': ['', [Validators.required]],
    'confirmPassword': ['', [Validators.required,validadorCoincidenciaPassword]]
  }
  );
  }
}