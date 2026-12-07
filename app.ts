import { Component, signal } from '@angular/core';

interface Recado {
  nombre: string;
  mensaje: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  recados = signal<Recado[]>([
    { nombre: 'Ana', mensaje: '¿Qué hicieron hoy en clase?' },
    { nombre: 'Luis', mensaje: '¿Qué vamos a desayunar?' },
    { nombre: 'Jime', mensaje: 'Ahora si, lo que viene siendo...' }
  ]);

  publicar(nombre: string, mensaje: string) {
    if (!nombre.trim() || !mensaje.trim()) return;
    this.recados.update(lista => [...lista, { nombre: nombre.trim(), mensaje: mensaje.trim() }]);
  }
}