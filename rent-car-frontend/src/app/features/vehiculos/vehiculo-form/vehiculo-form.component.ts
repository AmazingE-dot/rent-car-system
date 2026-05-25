import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { VehiculoService } from '../../../core/services/vehiculo.service';
import { Vehiculo, VehiculoRequest } from '../../../core/models/vehiculo.model';

@Component({
  selector: 'app-vehiculo-form',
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
    MatCheckboxModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="form-container">
      <div class="header">
        <button mat-icon-button routerLink="/vehiculos" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1>
          <mat-icon>{{ isEditMode ? 'edit' : 'add_circle' }}</mat-icon>
          {{ isEditMode ? 'Editar Vehículo' : 'Nuevo Vehículo' }}
        </h1>
      </div>

      <mat-card class="form-card">
        <mat-card-content>
          <form [formGroup]="vehiculoForm" (ngSubmit)="onSubmit()" class="vehiculo-form">
            
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Marca</mat-label>
                <input matInput formControlName="marca" placeholder="Ej: Toyota">
                <mat-icon matSuffix>directions_car</mat-icon>
                <mat-error *ngIf="vehiculoForm.get('marca')?.hasError('required')">
                  La marca es requerida
                </mat-error>
                <mat-error *ngIf="vehiculoForm.get('marca')?.hasError('minlength')">
                  La marca debe tener al menos 2 caracteres
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Modelo</mat-label>
                <input matInput formControlName="modelo" placeholder="Ej: Corolla">
                <mat-icon matSuffix>label</mat-icon>
                <mat-error *ngIf="vehiculoForm.get('modelo')?.hasError('required')">
                  El modelo es requerido
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Placa</mat-label>
                <input matInput formControlName="placa" placeholder="Ej: ABC123" style="text-transform: uppercase;">
                <mat-icon matSuffix>pin</mat-icon>
                <mat-error *ngIf="vehiculoForm.get('placa')?.hasError('required')">
                  La placa es requerida
                </mat-error>
                <mat-error *ngIf="vehiculoForm.get('placa')?.hasError('minlength')">
                  La placa debe tener al menos 5 caracteres
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Precio por Día (USD)</mat-label>
                <input matInput formControlName="precioDia" type="number" placeholder="Ej: 50.00">
                <span matPrefix>$&nbsp;</span>
                <mat-icon matSuffix>attach_money</mat-icon>
                <mat-error *ngIf="vehiculoForm.get('precioDia')?.hasError('required')">
                  El precio es requerido
                </mat-error>
                <mat-error *ngIf="vehiculoForm.get('precioDia')?.hasError('min')">
                  El precio debe ser mayor a 0
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row checkbox-row">
              <mat-checkbox formControlName="disponible" class="disponible-checkbox">
                Vehículo disponible para alquiler
              </mat-checkbox>
            </div>

            <div class="form-actions">
              <button mat-button type="button" routerLink="/vehiculos">
                <mat-icon>cancel</mat-icon>
                Cancelar
              </button>
              <button mat-raised-button color="primary" type="submit" [disabled]="vehiculoForm.invalid || loading">
                <mat-spinner *ngIf="loading" diameter="20"></mat-spinner>
                <mat-icon *ngIf="!loading">save</mat-icon>
                {{ loading ? 'Guardando...' : (isEditMode ? 'Actualizar' : 'Crear Vehículo') }}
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

    .vehiculo-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }

    .checkbox-row {
      margin: 8px 0;
    }

    .disponible-checkbox {
      font-size: 16px;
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
export class VehiculoFormComponent implements OnInit {
  vehiculoForm: FormGroup;
  isEditMode = false;
  vehiculoId: number | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private vehiculoService: VehiculoService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.vehiculoForm = this.fb.group({
      marca: ['', [Validators.required, Validators.minLength(2)]],
      modelo: ['', [Validators.required]],
      placa: ['', [Validators.required, Validators.minLength(5)]],
      precioDia: ['', [Validators.required, Validators.min(0.01)]],
      disponible: [true]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.isEditMode = true;
      this.vehiculoId = +id;
      this.loadVehiculo(this.vehiculoId);
    }
  }

  loadVehiculo(id: number): void {
    this.vehiculoService.getVehiculo(id).subscribe({
      next: (vehiculo) => {
        this.vehiculoForm.patchValue({
          marca: vehiculo.marca,
          modelo: vehiculo.modelo,
          placa: vehiculo.placa,
          precioDia: vehiculo.precioDia,
          disponible: vehiculo.disponible
        });
      },
      error: (error) => {
        console.error('Error al cargar vehículo:', error);
        this.showError('Error al cargar el vehículo');
        this.router.navigate(['/vehiculos']);
      }
    });
  }

  onSubmit(): void {
    if (this.vehiculoForm.valid) {
      this.loading = true;
      
      const vehiculoRequest: VehiculoRequest = {
        ...this.vehiculoForm.value,
        placa: this.vehiculoForm.value.placa.toUpperCase()
      };

      if (this.isEditMode && this.vehiculoId) {
        this.vehiculoService.updateVehiculo(this.vehiculoId, vehiculoRequest).subscribe({
          next: () => {
            this.showSuccess('Vehículo actualizado correctamente');
            this.router.navigate(['/vehiculos']);
          },
          error: (error) => {
            console.error('Error al actualizar vehículo:', error);
            this.showError('Error al actualizar el vehículo');
            this.loading = false;
          }
        });
      } else {
        this.vehiculoService.createVehiculo(vehiculoRequest).subscribe({
          next: () => {
            this.showSuccess('Vehículo creado correctamente');
            this.router.navigate(['/vehiculos']);
          },
          error: (error) => {
            console.error('Error al crear vehículo:', error);
            this.showError('Error al crear el vehículo');
            this.loading = false;
          }
        });
      }
    }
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
