export interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  placa: string;
  precioDia: number;
  disponible: boolean;
}

export interface VehiculoRequest {
  marca: string;
  modelo: string;
  placa: string;
  precioDia: number;
  disponible: boolean;
}
