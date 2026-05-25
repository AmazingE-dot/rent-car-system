import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { VehiculoListComponent } from './features/vehiculos/vehiculo-list/vehiculo-list.component';
import { VehiculoFormComponent } from './features/vehiculos/vehiculo-form/vehiculo-form.component';
import { OperacionListComponent } from './features/operaciones/operacion-list/operacion-list.component';
import { OperacionFormComponent } from './features/operaciones/operacion-form/operacion-form.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'vehiculos', component: VehiculoListComponent },
  { path: 'vehiculos/nuevo', component: VehiculoFormComponent },
  { path: 'vehiculos/editar/:id', component: VehiculoFormComponent },
  { path: 'operaciones', component: OperacionListComponent },
  { path: 'operaciones/alquilar', component: OperacionFormComponent },
  { path: '**', redirectTo: '' }
];
