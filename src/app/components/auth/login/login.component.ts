import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  
  formLogin = {
    email:'',
    password:''
  }

  errores=false

  constructor(private routerService:Router){

  }

  onSubmit(){
    if(this.formLogin.email=='jhg@gmail.com' && this.formLogin.password=='123'){
      this.routerService.navigate('[/home]')
    } else {
      this.errores=true
    }
    console.log(this.formLogin.email)
    console.log(this.formLogin.password)
  }

}
