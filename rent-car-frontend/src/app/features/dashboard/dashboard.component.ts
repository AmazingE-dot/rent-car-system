import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { VehiculoService } from '../../core/services/vehiculo.service';
import { OperacionService } from '../../core/services/operacion.service';
import { Vehiculo } from '../../core/models/vehiculo.model';
import { Operacion } from '../../core/models/operacion.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    RouterModule
  ],
  template: `
    <div class="dashboard-container">
      <h1 class="dashboard-title">
        <mat-icon>dashboard</mat-icon>
        Dashboard
      </h1>
      
      <!-- Estadísticas -->
      <div class="stats-grid">
        <mat-card class="stat-card">
          <mat-card-content>
            <div class="stat-icon-container" style="background-color: #3498db;">
              <mat-icon>directions_car</mat-icon>
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ totalVehiculos }}</span>
              <span class="stat-label">Total Vehículos</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card">
          <mat-card-content>
            <div class="stat-icon-container" style="background-color: #27ae60;">
              <mat-icon>check_circle</mat-icon>
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ vehiculosDisponibles }}</span>
              <span class="stat-label">Disponibles</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card">
          <mat-card-content>
            <div class="stat-icon-container" style="background-color: #e94560;">
              <mat-icon>receipt_long</mat-icon>
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ totalOperaciones }}</span>
              <span class="stat-label">Total Operaciones</span>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stat-card">
          <mat-card-content>
            <div class="stat-icon-container" style="background-color: #f39c12;">
              <mat-icon>pending_actions</mat-icon>
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ operacionesActivas }}</span>
              <span class="stat-label">Alquileres Activos</span>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Contenido principal -->
      <div class="content-grid">
        <!-- Últimos vehículos -->
        <mat-card class="content-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>directions_car</mat-icon>
              Últimos Vehículos
            </mat-card-title>
            <div class="spacer"></div>
            <button mat-button color="primary" routerLink="/vehiculos">
              Ver todos
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-header>
          
          <mat-card-content>
            <table mat-table [dataSource]="ultimosVehiculos" class="dashboard-table">
              <ng-container matColumnDef="marca">
                <th mat-header-cell *matHeaderCellDef>Marca</th>
                <td mat-cell *matCellDef="let vehiculo">{{ vehiculo.marca }}</td>
              </ng-container>

              <ng-container matColumnDef="modelo">
                <th mat-header-cell *matHeaderCellDef>Modelo</th>
                <td mat-cell *matCellDef="let vehiculo">{{ vehiculo.modelo }}</td>
              </ng-container>

              <ng-container matColumnDef="placa">
                <th mat-header-cell *matHeaderCellDef>Placa</th>
                <td mat-cell *matCellDef="let vehiculo">{{ vehiculo.placa }}</td>
              </ng-container>

              <ng-container matColumnDef="disponible">
                <th mat-header-cell *matHeaderCellDef>Estado</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <span class="status-badge" [class.available]="vehiculo.disponible" [class.unavailable]="!vehiculo.disponible">
                    {{ vehiculo.disponible ? 'Disponible' : 'No disponible' }}
                  </span>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumnsVehiculos"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumnsVehiculos;"></tr>
            </table>
            
            <div *ngIf="ultimosVehiculos.length === 0" class="empty-state">
              <mat-icon>info</mat-icon>
              <p>No hay vehículos registrados</p>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Últimas operaciones -->
        <mat-card class="content-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>receipt_long</mat-icon>
              Últimas Operaciones
            </mat-card-title>
            <div class="spacer"></div>
            <button mat-button color="primary" routerLink="/operaciones">
              Ver todas
              <mat-icon>arrow_forward</mat-icon>
            </button>
          </mat-card-header>
          
          <mat-card-content>
            <table mat-table [dataSource]="ultimasOperaciones" class="dashboard-table">
              <ng-container matColumnDef="id">
                <th mat-header-cell *matHeaderCellDef>ID</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.id }}</td>
              </ng-container>

              <ng-container matColumnDef="cliente">
                <th mat-header-cell *matHeaderCellDef>Cliente</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.cliente }}</td>
              </ng-container>

              <ng-container matColumnDef="estado">
                <th mat-header-cell *matHeaderCellDef>Estado</th>
                <td mat-cell *matCellDef="let operacion">
                  <span class="status-badge" 
                        [class.active]="operacion.estado === 'ACTIVA'" 
                        [class.cancelled]="operacion.estado === 'CANCELADA'"
                        [class.completed]="operacion.estado === 'COMPLETADA'">
                    {{ operacion.estado }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="precioTotal">
                <th mat-header-cell *matHeaderCellDef>Total</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.precioTotal | currency:'USD' }}</td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumnsOperaciones"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumnsOperaciones;"></tr>
            </table>
            
            <div *ngIf="ultimasOperaciones.length === 0" class="empty-state">
              <mat-icon>info</mat-icon>
              <p>No hay operaciones registradas</p>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-title {
      display: flex;
      align-items: center;
      gap: 12px;
      color: #1a1a2e;
      margin-bottom: 24px;
      
      mat-icon {
        font-size: 32px;
        width: 32px;
        height: 32px;
        color: #e94560;
      }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }

    .stat-card {
      border-radius: 12px;
      
      mat-card-content {
        display: flex;
        align-items: center;
        padding: 20px;
      }
    }

    .stat-icon-container {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 16px;
      
      mat-icon {
        font-size: 28px;
        width: 28px;
        height: 28px;
        color: white;
      }
    }

    .stat-info {
      display: flex;
      flex-direction: column;
    }

    .stat-number {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a2e;
      line-height: 1;
    }

    .stat-label {
      font-size: 14px;
      color: #666;
      margin-top: 4px;
    }

    .content-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 20px;
    }

    .content-card {
      border-radius: 12px;
      
      mat-card-header {
        padding: 16px 20px;
        border-bottom: 1px solid #eee;
      }
      
      mat-card-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        
        mat-icon {
          color: #e94560;
        }
      }
    }

    .spacer {
      flex: 1;
    }

    .dashboard-table {
      width: 100%;
    }

    .status-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .available, .active {
      background-color: #d4edda;
      color: #155724;
    }

    .unavailable, .cancelled {
      background-color: #f8d7da;
      color: #721c24;
    }

    .completed {
      background-color: #cce5ff;
      color: #004085;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      color: #666;
      
      mat-icon {
        font-size: 48px;
        width: 48px;
        height: 48px;
        margin-bottom: 12px;
        color: #ccc;
      }
    }

    @media (max-width: 768px) {
      .dashboard-container {
        padding: 16px;
      }
      
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      
      .content-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  totalVehiculos = 0;
  vehiculosDisponibles = 0;
  totalOperaciones = 0;
  operacionesActivas = 0;
  
  ultimosVehiculos: Vehiculo[] = [];
  ultimasOperaciones: Operacion[] = [];
  
  displayedColumnsVehiculos: string[] = ['marca', 'modelo', 'placa', 'disponible'];
  displayedColumnsOperaciones: string[] = ['id', 'cliente', 'estado', 'precioTotal'];

  constructor(
    private vehiculoService: VehiculoService,
    private operacionService: OperacionService
  ) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.vehiculoService.getVehiculos().subscribe({
      next: (vehiculos) => {
        this.totalVehiculos = vehiculos.length;
        this.vehiculosDisponibles = vehiculos.filter(v => v.disponible).length;
        this.ultimosVehiculos = vehiculos.slice(0, 5);
      },
      error: (error) => {
        console.error('Error al cargar vehículos:', error);
      }
    });

    this.operacionService.getOperaciones().subscribe({
      next: (operaciones) => {
        this.totalOperaciones = operaciones.length;
        this.operacionesActivas = operaciones.filter(o => o.estado === 'ACTIVA').length;
        this.ultimasOperaciones = operaciones.slice(0, 5);
      },
      error: (error) => {
        console.error('Error al cargar operaciones:', error);
      }
    });
  }
}
