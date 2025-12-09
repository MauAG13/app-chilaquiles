import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // Para redirigir si no hay login
import { DataService } from '../../services/data';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss'
})
export class AdminDashboard implements OnInit {

  pedidos: any[] = [];
  clientes: any[] = [];

  ventas: any[] = [];

  get totalVentas(): number {
    return this.ventas.reduce((sum, item) => sum + Number(item.monto_total), 0);
  }

  terminoBusqueda: string = '';

  seccionActiva: string = 'pedidos';

  constructor(private dataService: DataService, private router: Router) { }

  ngOnInit(): void {
    if (!localStorage.getItem('admin_token')) {
      this.router.navigate(['/login']);
    } else {
      this.cargarDatos();
    }
  }

  cargarDatos() {
    this.dataService.getPedidosAdmin().subscribe((data: any) => {
      this.pedidos = data;
      this.ventas = this.pedidos.filter(p => p.estatus === 'completado');
    });

    this.dataService.getClientes().subscribe((data: any) => {
      this.clientes = data;
    });
  }

  marcarCompletado(pedido: any) {
    if (confirm(`¿Confirmar entrega del pedido #${pedido.id_pedido}?`)) {
      this.dataService.updateEstatusPedido(pedido.id_pedido, 'completado').subscribe(() => {
        pedido.estatus = 'completado';
        this.ventas = this.pedidos.filter(p => p.estatus === 'completado');
      });
    }
  }

  eliminarPedido(id: number) {
    if (confirm('¿Estás seguro de ELIMINAR este pedido? No se puede deshacer.')) {
      this.dataService.deletePedido(id).subscribe(() => {
        this.pedidos = this.pedidos.filter(p => p.id_pedido !== id);
        this.ventas = this.ventas.filter(p => p.id_pedido !== id);
      });
    }
  }

  eliminarCliente(id: number) {
    if (confirm('¿Eliminar cliente? Si tiene pedidos, no se podrá borrar.')) {
      this.dataService.deleteCliente(id).subscribe({
        next: () => {
          this.clientes = this.clientes.filter(c => c.id_cliente !== id);
        },
        error: () => alert('No se puede borrar este cliente porque tiene pedidos registrados.')
      });
    }
  }

  cerrarSesion() {
    localStorage.removeItem('admin_token');
    this.router.navigate(['/']);
  }

  get pedidosFiltrados() {
    return this.pedidos.filter(p =>
      p.id_pedido.toString().includes(this.terminoBusqueda) ||
      p.nombre_completo.toLowerCase().includes(this.terminoBusqueda.toLowerCase())
    );
  }

  get clientesFiltrados() {
    return this.clientes.filter(c =>
      c.nombre_completo.toLowerCase().includes(this.terminoBusqueda.toLowerCase()) ||
      c.telefono.includes(this.terminoBusqueda)
    );
  }
}