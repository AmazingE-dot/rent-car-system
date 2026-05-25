import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OperacionService } from '../../../core/services/operacion.service';
import { Operacion } from '../../../core/models/operacion.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-operacion-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="operaciones-container">
      <div class="header">
        <h1>
          <mat-icon>receipt_long</mat-icon>
          Operaciones
        </h1>
        <button mat-raised-button color="primary" routerLink="/operaciones/alquilar">
          <mat-icon>add_shopping_cart</mat-icon>
          Nuevo Alquiler
        </button>
      </div>

      <!-- Filtros -->
      <mat-card class="filter-card">
        <mat-card-content>
          <div class="filters">
            <span class="filter-label">Filtrar por estado:</span>
            <mat-chip-listbox (change)="filterByStatus($event)">
              <mat-chip-option selected>Todas</mat-chip-option>
              <mat-chip-option value="ACTIVA">Activas</mat-chip-option>
              <mat-chip-option value="CANCELADA">Canceladas</mat-chip-option>
              <mat-chip-option value="COMPLETADA">Completadas</mat-chip-option>
            </mat-chip-listbox>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Tabla de operaciones -->
      <mat-card class="table-card">
        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="dataSource" matSort class="operaciones-table">
              
              <ng-container matColumnDef="id">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.id }}</td>
              </ng-container>

              <ng-container matColumnDef="cliente">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Cliente</th>
                <td mat-cell *matCellDef="let operacion">
                  <span class="cliente-text">{{ operacion.cliente }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="vehiculoId">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Vehículo ID</th>
                <td mat-cell *matCellDef="let operacion">
                  <span class="vehiculo-badge">{{ operacion.vehiculoId }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="fechaInicio">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Fecha Inicio</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.fechaInicio | date:'dd/MM/yyyy' }}</td>
              </ng-container>

              <ng-container matColumnDef="fechaFin">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Fecha Fin</th>
                <td mat-cell *matCellDef="let operacion">{{ operacion.fechaFin | date:'dd/MM/yyyy' }}</td>
              </ng-container>

              <ng-container matColumnDef="estado">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Estado</th>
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
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Total</th>
                <td mat-cell *matCellDef="let operacion">
                  <span class="precio">{{ operacion.precioTotal | currency:'USD' }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="acciones">
                <th mat-header-cell *matHeaderCellDef>Acciones</th>
                <td mat-cell *matCellDef="let operacion">
                  <div class="actions">
                    <button mat-icon-button color="warn" 
                            *ngIf="operacion.estado === 'ACTIVA'"
                            (click)="confirmCancel(operacion)"
                            matTooltip="Cancelar operación">
                      <mat-icon>cancel</mat-icon>
                    </button>
                  </div>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
          </div>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" showFirstLastButtons></mat-paginator>
          
          <div *ngIf="dataSource.data.length === 0 && !loading" class="empty-state">
            <mat-icon>info</mat-icon>
            <p>No se encontraron operaciones</p>
            <button mat-raised-button color="primary" routerLink="/operaciones/alquilar">
              <mat-icon>add_shopping_cart</mat-icon>
              Crear primer alquiler
            </button>
          </div>

          <div *ngIf="loading" class="loading-state">
            <mat-spinner></mat-spinner>
            <p>Cargando operaciones...</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .operaciones-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      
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

    .filter-card {
      margin-bottom: 20px;
      border-radius: 12px;
    }

    .filters {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    .filter-label {
      font-weight: 500;
      color: #666;
    }

    .table-card {
      border-radius: 12px;
    }

    .table-container {
      overflow-x: auto;
    }

    .operaciones-table {
      width: 100%;
    }

    .cliente-text {
      font-weight: 500;
      color: #1a1a2e;
    }

    .vehiculo-badge {
      background-color: #e3f2fd;
      padding: 4px 12px;
      border-radius: 4px;
      font-weight: 500;
      color: #1976d2;
    }

    .precio {
      font-weight: 600;
      color: #27ae60;
    }

    .status-badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 500;
    }

    .active {
      background-color: #d4edda;
      color: #155724;
    }

    .cancelled {
      background-color: #f8d7da;
      color: #721c24;
    }

    .completed {
      background-color: #cce5ff;
      color: #004085;
    }

    .actions {
      display: flex;
      gap: 4px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      color: #666;
      
      mat-icon {
        font-size: 64px;
        width: 64px;
        height: 64px;
        margin-bottom: 16px;
        color: #ccc;
      }
      
      p {
        margin-bottom: 20px;
        font-size: 18px;
      }
    }

    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      color: #666;
      
      p {
        margin-top: 16px;
        font-size: 16px;
      }
    }

    @media (max-width: 768px) {
      .operaciones-container {
        padding: 16px;
      }
      
      .header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
    }
  `]
})
export class OperacionListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'cliente', 'vehiculoId', 'fechaInicio', 'fechaFin', 'estado', 'precioTotal', 'acciones'];
  dataSource = new MatTableDataSource<Operacion>();
  loading = false;

  constructor(
    private operacionService: OperacionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadOperaciones();
  }

  loadOperaciones(): void {
    this.loading = true;
    this.operacionService.getOperaciones().subscribe({
      next: (operaciones) => {
        this.dataSource.data = operaciones;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar operaciones:', error);
        this.showError('Error al cargar las operaciones');
        this.loading = false;
      }
    });
  }

  filterByStatus(event: any): void {
    const value = event.value;
    
    if (value && value !== 'Todas') {
      this.operacionService.getOperaciones().subscribe({
        next: (operaciones) => {
          this.dataSource.data = operaciones.filter(op => op.estado === value);
        },
        error: (error) => {
          console.error('Error al filtrar operaciones:', error);
        }
      });
    } else {
      this.loadOperaciones();
    }
  }

  confirmCancel(operacion: Operacion): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        title: 'Cancelar Operación',
        message: `¿Estás seguro de cancelar la operación #${operacion.id} del cliente ${operacion.cliente}?`,
        confirmText: 'Cancelar Operación',
        cancelText: 'No Cancelar',
        icon: 'cancel',
        color: '#e74c3c'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.cancelOperacion(operacion.id);
      }
    });
  }

  cancelOperacion(id: number): void {
    this.operacionService.cancelar(id).subscribe({
      next: () => {
        this.showSuccess('Operación cancelada correctamente');
        this.loadOperaciones();
      },
      error: (error) => {
        console.error('Error al cancelar operación:', error);
        this.showError('Error al cancelar la operación');
      }
    });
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
