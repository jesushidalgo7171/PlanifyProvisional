import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  mostrarTexto(event:Event){
    const elemento= event.target as HTMLInputElement
    
    console.log(elemento.value)
  }
}
