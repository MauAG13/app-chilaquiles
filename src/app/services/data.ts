import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getTamanos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/tamanos`);
  }

  createPedido(pedido: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/pedidos`, pedido);
  }

  login(credenciales: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credenciales);
  }

  getPedidosAdmin(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/pedidos`);
  }

  updateEstatusPedido(id: number, estatus: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/pedidos/${id}`, { estatus });
  }

  getClientes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/clientes`);
  }

  deletePedido(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/pedidos/${id}`);
  }

  deleteCliente(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/clientes/${id}`);
  }
}