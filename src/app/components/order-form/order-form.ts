import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './order-form.html',
  styleUrl: './order-form.scss'
})
export class OrderForm implements OnInit {

  tamanos: any[] = [];

  pedido = {
    nombre: '',
    telefono: '',
    calle: '',
    numero: '',
    id_tamano: null,
    proteina: 'Huevo',
    comentarios: '',
    monto_total: 0
  };

  extras = {
    cebolla: true,
    crema: true,
    queso: true,
    aguacate: false,
    pollo_extra: false
  };

  precioTamanoSeleccionado: number = 0;

  constructor(
    private dataService: DataService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.dataService.getTamanos().subscribe((data: any) => {
      this.tamanos = data;
    });
  }

  calcularTotal() {
    const tamanoObj = this.tamanos.find(t => t.id_tamano == this.pedido.id_tamano);
    this.precioTamanoSeleccionado = tamanoObj ? parseFloat(tamanoObj.precio_base) : 0;

    let total = this.precioTamanoSeleccionado;

    if (this.extras.aguacate) total += 15;
    if (this.extras.pollo_extra) total += 25;

    this.pedido.monto_total = total;
  }

  enviarPedido() {
    if (!this.pedido.id_tamano || !this.pedido.telefono || !this.pedido.nombre) {
      alert('Por favor completa los campos obligatorios (Tamaño, Nombre y Teléfono)');
      return;
    }

    const extrasTexto = Object.keys(this.extras)
      .filter(key => this.extras[key as keyof typeof this.extras])
      .join(', ');

    const datosFinales = {
      ...this.pedido,
      extras: extrasTexto
    };

    this.dataService.createPedido(datosFinales).subscribe({
      next: (res) => {
        alert('¡Pedido recibido! Tu comida estará lista pronto.');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error(err);
        alert('Hubo un error al enviar el pedido. Intenta de nuevo.');
      }
    });
  }
}