import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Operacion, OperacionRequest } from '../models/operacion.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OperacionService {
  private apiUrl = `${environment.apiUrl}/operaciones`;

  constructor(private http: HttpClient) {}

  getOperaciones(): Observable<Operacion[]> {
    return this.http.get<Operacion[]>(this.apiUrl);
  }

  getOperacion(id: number): Observable<Operacion> {
    return this.http.get<Operacion>(`${this.apiUrl}/${id}`);
  }

  alquilar(operacion: OperacionRequest): Observable<Operacion> {
    return this.http.post<Operacion>(`${this.apiUrl}/alquilar`, operacion);
  }

  cancelar(id: number): Observable<Operacion> {
    return this.http.post<Operacion>(`${this.apiUrl}/cancelar/${id}`, {});
  }
}
