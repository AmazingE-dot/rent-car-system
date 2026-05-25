import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="dialog-container">
      <div class="dialog-header" [style.background-color]="data.color || '#e94560'">
        <mat-icon class="dialog-icon">{{ data.icon || 'warning' }}</mat-icon>
        <h2 mat-dialog-title>{{ data.title }}</h2>
      </div>
      
      <mat-dialog-content>
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">
          <mat-icon>close</mat-icon>
          {{ data.cancelText || 'Cancelar' }}
        </button>
        <button mat-raised-button [color]="data.color === '#27ae60' ? 'primary' : 'warn'" 
                (click)="onConfirm()">
          <mat-icon>check</mat-icon>
          {{ data.confirmText || 'Confirmar' }}
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container {
      padding: 0;
      min-width: 400px;
    }

    .dialog-header {
      display: flex;
      align-items: center;
      padding: 20px 24px;
      color: white;
      border-radius: 4px 4px 0 0;
    }

    .dialog-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      margin-right: 12px;
    }

    .dialog-header h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 500;
    }

    mat-dialog-content {
      padding: 24px;
      min-height: 60px;
    }

    mat-dialog-content p {
      margin: 0;
      font-size: 16px;
      color: #666;
      line-height: 1.5;
    }

    mat-dialog-actions {
      padding: 16px 24px;
      border-top: 1px solid #eee;
    }

    button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class ConfirmDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) { }

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
