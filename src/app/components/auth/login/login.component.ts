import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  formLogin = {
    email: '',
    password: ''
  };

  errores = false;

  constructor(private router: Router) {}

  onSubmit() {
    if (
      this.formLogin.email === 'jhg@gmail.com' &&
      this.formLogin.password === '123'
    ) {
      this.errores = false;
      this.router.navigate(['/tasks']);
    } else {
      this.errores = true;
    }
  }
}
