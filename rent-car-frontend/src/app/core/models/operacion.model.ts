export interface Operacion {
  id: number;
  vehiculoId: number;
  cliente: string;
  fechaInicio: string;
  fechaFin: string;
  estado: 'ACTIVA' | 'CANCELADA' | 'COMPLETADA';
  precioTotal: number;
}

export interface OperacionRequest {
  vehiculoId: number;
  cliente: string;
  fechaInicio: string;
  fechaFin: string;
}
