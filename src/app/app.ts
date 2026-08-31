import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './card/card';
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Card, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{ 
  titulo = 'Monitor de Finanças e Controle de Gastos Pessoais';
  usuarios = 25;
  
  usuarioslogados() {
   this.usuarios = this.usuarios + 1;
  }

email = '';
erro = '';
enviado = false;
enviar() {
// a mesma regra da Etapa 1, agora ligada na tela
const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
if (!valido) {
this.erro = 'E-mail inválido';
this.enviado = false;
return;

this.erro = '';
this.enviado = true
}
}
}




 