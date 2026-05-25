import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OperacionService } from '../../../core/services/operacion.service';
import { VehiculoService } from '../../../core/services/vehiculo.service';
import { OperacionRequest } from '../../../core/models/operacion.model';
import { Vehiculo } from '../../../core/models/vehiculo.model';

@Component({
  selector: 'app-operacion-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="form-container">
      <div class="header">
        <button mat-icon-button routerLink="/operaciones" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1>
          <mat-icon>add_shopping_cart</mat-icon>
          Nuevo Alquiler
        </h1>
      </div>

      <mat-card class="form-card">
        <mat-card-content>
          <form [formGroup]="operacionForm" (ngSubmit)="onSubmit()" class="operacion-form">
            
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Seleccionar Vehículo</mat-label>
                <mat-select formControlName="vehiculoId">
                  <mat-option *ngFor="let vehiculo of vehiculosDisponibles" [value]="vehiculo.id">
                    {{ vehiculo.marca }} {{ vehiculo.modelo }} - {{ vehiculo.placa }} ({{ vehiculo.precioDia | currency:'USD' }}/día)
                  </mat-option>
                </mat-select>
                <mat-icon matSuffix>directions_car</mat-icon>
                <mat-error *ngIf="operacionForm.get('vehiculoId')?.hasError('required')">
                  Debe seleccionar un vehículo
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Nombre del Cliente</mat-label>
                <input matInput formControlName="cliente" placeholder="Ej: Juan Pérez">
                <mat-icon matSuffix>person</mat-icon>
                <mat-error *ngIf="operacionForm.get('cliente')?.hasError('required')">
                  El nombre del cliente es requerido
                </mat-error>
                <mat-error *ngIf="operacionForm.get('cliente')?.hasError('minlength')">
                  El nombre debe tener al menos 3 caracteres
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Fecha de Inicio</mat-label>
                <input matInput [matDatepicker]="pickerInicio" formControlName="fechaInicio">
                <mat-datepicker-toggle matSuffix [for]="pickerInicio"></mat-datepicker-toggle>
                <mat-datepicker #pickerInicio></mat-datepicker>
                <mat-error *ngIf="operacionForm.get('fechaInicio')?.hasError('required')">
                  La fecha de inicio es requerida
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Fecha de Fin</mat-label>
                <input matInput [matDatepicker]="pickerFin" formControlName="fechaFin">
                <mat-datepicker-toggle matSuffix [for]="pickerFin"></mat-datepicker-toggle>
                <mat-datepicker #pickerFin></mat-datepicker>
                <mat-error *ngIf="operacionForm.get('fechaFin')?.hasError('required')">
                  La fecha de fin es requerida
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Resumen de costos -->
            <div class="cost-summary" *ngIf="selectedVehiculo && operacionForm.get('fechaInicio')?.value && operacionForm.get('fechaFin')?.value">
              <h3>
                <mat-icon>receipt</mat-icon>
                Resumen de Costos
              </h3>
              <div class="cost-details">
                <div class="cost-item">
                  <span>Vehículo:</span>
                  <span>{{ selectedVehiculo.marca }} {{ selectedVehiculo.modelo }}</span>
                </div>
                <div class="cost-item">
                  <span>Precio por día:</span>
                  <span>{{ selectedVehiculo.precioDia | currency:'USD' }}</span>
                </div>
                <div class="cost-item">
                  <span>Número de días:</span>
                  <span>{{ calcularDias() }}</span>
                </div>
                <div class="cost-item total">
                  <span>Total:</span>
                  <span>{{ calcularTotal() | currency:'USD' }}</span>
                </div>
              </div>
            </div>

            <div class="form-actions">
              <button mat-button type="button" routerLink="/operaciones">
                <mat-icon>cancel</mat-icon>
                Cancelar
              </button>
              <button mat-raised-button color="primary" type="submit" [disabled]="operacionForm.invalid || loading">
                <mat-spinner *ngIf="loading" diameter="20"></mat-spinner>
                <mat-icon *ngIf="!loading">check_circle</mat-icon>
                {{ loading ? 'Procesando...' : 'Confirmar Alquiler' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .form-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
      
      .back-button {
        color: #666;
      }
      
      h1 {
        display: flex;
        align-items: center;
        gap: 12px;
        color: #1a1a2e;
        margin: 0;
        
        mat-icon {
          font-size: 32px;
          width: 32px;
          height: 32px;
          color: #e94560;
        }
      }
    }

    .form-card {
      border-radius: 12px;
    }

    .operacion-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }

    .cost-summary {
      background-color: #f8f9fa;
      border-radius: 8px;
      padding: 20px;
      margin: 16px 0;
      
      h3 {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #1a1a2e;
        margin: 0 0 16px 0;
        
        mat-icon {
          color: #e94560;
        }
      }
    }

    .cost-details {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .cost-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      border-bottom: 1px solid #eee;
      
      &:last-child {
        border-bottom: none;
      }
      
      &.total {
        font-weight: 600;
        font-size: 18px;
        color: #27ae60;
        border-top: 2px solid #27ae60;
        margin-top: 8px;
        padding-top: 16px;
      }
    }

    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 24px;
      padding-top: 24px;
      border-top: 1px solid #eee;
      
      button {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    @media (max-width: 768px) {
      .form-container {
        padding: 16px;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class OperacionFormComponent implements OnInit {
  operacionForm: FormGroup;
  loading = false;
  vehiculosDisponibles: Vehiculo[] = [];
  selectedVehiculo: Vehiculo | null = null;

  constructor(
    private fb: FormBuilder,
    private operacionService: OperacionService,
    private vehiculoService: VehiculoService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.operacionForm = this.fb.group({
      vehiculoId: ['', [Validators.required]],
      cliente: ['', [Validators.required, Validators.minLength(3)]],
      fechaInicio: ['', [Validators.required]],
      fechaFin: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadVehiculosDisponibles();
    
    // Pre-seleccionar vehículo si viene en query params
    const vehiculoId = this.route.snapshot.queryParamMap.get('vehiculoId');
    if (vehiculoId) {
      this.operacionForm.patchValue({ vehiculoId: +vehiculoId });
      this.onVehiculoChange(+vehiculoId);
    }
    
    // Escuchar cambios en vehículo seleccionado
    this.operacionForm.get('vehiculoId')?.valueChanges.subscribe(id => {
      this.onVehiculoChange(id);
    });
  }

  loadVehiculosDisponibles(): void {
    this.vehiculoService.buscarPorDisponible(true).subscribe({
      next: (vehiculos) => {
        this.vehiculosDisponibles = vehiculos;
      },
      error: (error) => {
        console.error('Error al cargar vehículos:', error);
        this.showError('Error al cargar los vehículos disponibles');
      }
    });
  }

  onVehiculoChange(id: number): void {
    this.selectedVehiculo = this.vehiculosDisponibles.find(v => v.id === id) || null;
  }

  calcularDias(): number {
    const inicio = this.operacionForm.get('fechaInicio')?.value;
    const fin = this.operacionForm.get('fechaFin')?.value;
    
    if (inicio && fin) {
      const diffTime = Math.abs(fin.getTime() - inicio.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  }

  calcularTotal(): number {
    const dias = this.calcularDias();
    if (this.selectedVehiculo && dias > 0) {
      return dias * this.selectedVehiculo.precioDia;
    }
    return 0;
  }

  onSubmit(): void {
    if (this.operacionForm.valid) {
      this.loading = true;
      
      const formValue = this.operacionForm.value;
      const operacionRequest: OperacionRequest = {
        vehiculoId: formValue.vehiculoId,
        cliente: formValue.cliente,
        fechaInicio: this.formatDate(formValue.fechaInicio),
        fechaFin: this.formatDate(formValue.fechaFin)
      };

      this.operacionService.alquilar(operacionRequest).subscribe({
        next: () => {
          this.showSuccess('Alquiler registrado correctamente');
          this.router.navigate(['/operaciones']);
        },
        error: (error) => {
          console.error('Error al registrar alquiler:', error);
          this.showError('Error al registrar el alquiler');
          this.loading = false;
        }
      });
    }
  }

  private formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  showSuccess(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }
}
