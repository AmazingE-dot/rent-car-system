import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { VehiculoService } from '../../../core/services/vehiculo.service';
import { Vehiculo } from '../../../core/models/vehiculo.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-vehiculo-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatDialogModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  template: `
    <div class="vehiculos-container">
      <div class="header">
        <h1>
          <mat-icon>directions_car</mat-icon>
          Vehículos
        </h1>
        <button mat-raised-button color="primary" routerLink="/vehiculos/nuevo">
          <mat-icon>add</mat-icon>
          Nuevo Vehículo
        </button>
      </div>

      <!-- Filtros -->
      <mat-card class="filter-card">
        <mat-card-content>
          <div class="filters">
            <mat-form-field appearance="outline">
              <mat-label>Buscar por marca o modelo</mat-label>
              <input matInput (keyup)="applyFilter($event)" placeholder="Ej: Toyota, Corolla..." #input>
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
            
            <div class="filter-chips">
              <mat-chip-listbox (change)="filterByAvailability($event)">
                <mat-chip-option selected>Todos</mat-chip-option>
                <mat-chip-option value="true">Disponibles</mat-chip-option>
                <mat-chip-option value="false">No disponibles</mat-chip-option>
              </mat-chip-listbox>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Tabla de vehículos -->
      <mat-card class="table-card">
        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="dataSource" matSort class="vehiculos-table">
              
              <ng-container matColumnDef="id">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
                <td mat-cell *matCellDef="let vehiculo">{{ vehiculo.id }}</td>
              </ng-container>

              <ng-container matColumnDef="marca">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Marca</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <span class="marca-text">{{ vehiculo.marca }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="modelo">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Modelo</th>
                <td mat-cell *matCellDef="let vehiculo">{{ vehiculo.modelo }}</td>
              </ng-container>

              <ng-container matColumnDef="placa">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Placa</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <span class="placa-badge">{{ vehiculo.placa }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="precioDia">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Precio/Día</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <span class="precio">{{ vehiculo.precioDia | currency:'USD' }}</span>
                </td>
              </ng-container>

              <ng-container matColumnDef="disponible">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Estado</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <span class="status-badge" [class.available]="vehiculo.disponible" [class.unavailable]="!vehiculo.disponible">
                    {{ vehiculo.disponible ? 'Disponible' : 'No disponible' }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="acciones">
                <th mat-header-cell *matHeaderCellDef>Acciones</th>
                <td mat-cell *matCellDef="let vehiculo">
                  <div class="actions">
                    <button mat-icon-button color="primary" 
                            [routerLink]="['/vehiculos/editar', vehiculo.id]"
                            matTooltip="Editar vehículo">
                      <mat-icon>edit</mat-icon>
                    </button>
                    
                    <button mat-icon-button color="accent" 
                            *ngIf="vehiculo.disponible"
                            [routerLink]="['/operaciones/alquilar']"
                            [queryParams]="{vehiculoId: vehiculo.id}"
                            matTooltip="Alquilar vehículo">
                      <mat-icon>add_shopping_cart</mat-icon>
                    </button>
                    
                    <button mat-icon-button color="warn" 
                            (click)="confirmDelete(vehiculo)"
                            matTooltip="Eliminar vehículo">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </div>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>
          </div>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" showFirstLastButtons></mat-paginator>
          
          <div *ngIf="dataSource.data.length === 0" class="empty-state">
            <mat-icon>info</mat-icon>
            <p>No se encontraron vehículos</p>
            <button mat-raised-button color="primary" routerLink="/vehiculos/nuevo">
              <mat-icon>add</mat-icon>
              Crear primer vehículo
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .vehiculos-container {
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
      gap: 20px;
      align-items: center;
      flex-wrap: wrap;
      
      mat-form-field {
        flex: 1;
        min-width: 250px;
      }
    }

    .filter-chips {
      display: flex;
      gap: 8px;
    }

    .table-card {
      border-radius: 12px;
    }

    .table-container {
      overflow-x: auto;
    }

    .vehiculos-table {
      width: 100%;
    }

    .marca-text {
      font-weight: 500;
      color: #1a1a2e;
    }

    .placa-badge {
      background-color: #f0f0f0;
      padding: 4px 12px;
      border-radius: 4px;
      font-family: monospace;
      font-weight: 500;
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

    .available {
      background-color: #d4edda;
      color: #155724;
    }

    .unavailable {
      background-color: #f8d7da;
      color: #721c24;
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

    @media (max-width: 768px) {
      .vehiculos-container {
        padding: 16px;
      }
      
      .header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }
      
      .filters {
        flex-direction: column;
      }
    }
  `]
})
export class VehiculoListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['id', 'marca', 'modelo', 'placa', 'precioDia', 'disponible', 'acciones'];
  dataSource = new MatTableDataSource<Vehiculo>();

  constructor(
    private vehiculoService: VehiculoService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadVehiculos();
  }

  loadVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe({
      next: (vehiculos) => {
        this.dataSource.data = vehiculos;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (error) => {
        console.error('Error al cargar vehículos:', error);
        this.showError('Error al cargar los vehículos');
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  filterByAvailability(event: any): void {
    const value = event.value;
    
    if (value === 'true') {
      this.vehiculoService.buscarPorDisponible(true).subscribe({
        next: (vehiculos) => {
          this.dataSource.data = vehiculos;
        },
        error: (error) => {
          console.error('Error al filtrar vehículos:', error);
        }
      });
    } else if (value === 'false') {
      this.vehiculoService.buscarPorDisponible(false).subscribe({
        next: (vehiculos) => {
          this.dataSource.data = vehiculos;
        },
        error: (error) => {
          console.error('Error al filtrar vehículos:', error);
        }
      });
    } else {
      this.loadVehiculos();
    }
  }

  confirmDelete(vehiculo: Vehiculo): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: {
        title: 'Eliminar Vehículo',
        message: `¿Estás seguro de eliminar el vehículo ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.placa})?`,
        confirmText: 'Eliminar',
        cancelText: 'Cancelar',
        icon: 'delete',
        color: '#e74c3c'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteVehiculo(vehiculo.id);
      }
    });
  }

  deleteVehiculo(id: number): void {
    this.vehiculoService.deleteVehiculo(id).subscribe({
      next: () => {
        this.showSuccess('Vehículo eliminado correctamente');
        this.loadVehiculos();
      },
      error: (error) => {
        console.error('Error al eliminar vehículo:', error);
        this.showError('Error al eliminar el vehículo');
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
