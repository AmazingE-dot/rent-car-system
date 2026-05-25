import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule
  ],
  template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav mode="side" opened class="sidenav">
        <div class="sidenav-header">
          <mat-icon class="logo-icon">directions_car</mat-icon>
          <h2>Rent Car System</h2>
        </div>
        
        <mat-nav-list class="nav-list">
          <a mat-list-item 
             routerLink="/" 
             routerLinkActive="active-link"
             [routerLinkActiveOptions]="{exact: true}"
             class="nav-item">
            <mat-icon matListItemIcon class="nav-icon">dashboard</mat-icon>
            <span matListItemTitle class="nav-text">Dashboard</span>
          </a>
          
          <a mat-list-item 
             routerLink="/vehiculos" 
             routerLinkActive="active-link"
             class="nav-item">
            <mat-icon matListItemIcon class="nav-icon">directions_car</mat-icon>
            <span matListItemTitle class="nav-text">Vehículos</span>
          </a>
          
          <a mat-list-item 
             routerLink="/vehiculos/nuevo" 
             routerLinkActive="active-link"
             class="nav-item">
            <mat-icon matListItemIcon class="nav-icon">add_circle</mat-icon>
            <span matListItemTitle class="nav-text">Nuevo Vehículo</span>
          </a>
          
          <a mat-list-item 
             routerLink="/operaciones" 
             routerLinkActive="active-link"
             class="nav-item">
            <mat-icon matListItemIcon class="nav-icon">receipt_long</mat-icon>
            <span matListItemTitle class="nav-text">Operaciones</span>
          </a>
          
          <a mat-list-item 
             routerLink="/operaciones/alquilar" 
             routerLinkActive="active-link"
             class="nav-item">
            <mat-icon matListItemIcon class="nav-icon">add_shopping_cart</mat-icon>
            <span matListItemTitle class="nav-text">Nuevo Alquiler</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      
      <mat-sidenav-content class="main-content">
        <ng-content></ng-content>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
    }

    .sidenav-container {
      height: 100%;
    }

    .sidenav {
      width: 260px;
      background-color: #1a1a2e;
      border-right: none;
    }

    .sidenav-header {
      display: flex;
      align-items: center;
      padding: 24px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      margin-bottom: 12px;
    }

    .logo-icon {
      font-size: 36px;
      width: 36px;
      height: 36px;
      color: #e94560;
      margin-right: 14px;
    }

    .sidenav-header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      letter-spacing: 0.5px;
      color: #ffffff;
    }

    .nav-list {
      padding: 0 12px;
    }

    ::ng-deep .mat-mdc-list-item {
      color: rgba(255, 255, 255, 0.85) !important;
    }

    ::ng-deep .mat-mdc-list-item:hover {
      background-color: rgba(233, 69, 96, 0.15) !important;
      color: #e94560 !important;
    }

    ::ng-deep .mat-mdc-list-item:hover .mdc-list-item__primary-text {
      color: #e94560 !important;
    }

    ::ng-deep .mat-mdc-list-item:hover mat-icon {
      color: #e94560 !important;
    }

    ::ng-deep .mat-mdc-list-item .mdc-list-item__primary-text {
      color: rgba(255, 255, 255, 0.85);
    }

    ::ng-deep .mat-mdc-list-item mat-icon {
      color: rgba(255, 255, 255, 0.6);
    }

    ::ng-deep .active-link {
      background-color: #e94560 !important;
    }

    ::ng-deep .active-link .mdc-list-item__primary-text {
      color: #ffffff !important;
    }

    ::ng-deep .active-link mat-icon {
      color: #ffffff !important;
    }

    .nav-list a {
      border-radius: 8px;
      margin-bottom: 4px;
      transition: all 0.2s ease;
      min-height: 48px;
    }

    .main-content {
      background-color: #f5f5f5;
      min-height: 100vh;
    }
  `]
})
export class NavbarComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
}
