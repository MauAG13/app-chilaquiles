import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-menu-tamanos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu-tamanos.html',
  styleUrl: './menu-tamanos.scss'
})
export class MenuTamanos implements OnInit {

  tamanos: any[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.obtenerTamanos();
  }

  obtenerTamanos() {
    // AQUÍ ESTABA EL ERROR: Agregamos el tipo ": any" a data y err
    this.dataService.getTamanos().subscribe({
      next: (data: any) => {
        // Asignamos las nuevas fotos de las cajas según el orden
        this.tamanos = data.map((tamano: any, index: number) => {

          // Asignación de imágenes (asegúrate que los nombres coincidan con tu carpeta public)
          let imagen = 'caja_mini.png';
          if (index === 1) imagen = 'caja_normal.jpg';
          if (index === 2) imagen = 'caja_grande.png';

          return { ...tamano, imagen: imagen };
        });
      },
      error: (err: any) => {
        console.error('Error al conectar con la API:', err);
        alert('No se pudo conectar al servidor. Asegúrate de que el backend (node index.js) esté corriendo.');
      }
    });
  }
}