import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.css'
})
export class AppLayoutComponent {

  constructor(private router: Router) {}

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goToAddEmployee() {
    this.router.navigate(['/employees/add']);
  }

  goToPositions() {
    this.router.navigate(['/positions']);
  }

  goToReports() {
    this.router.navigate(['/reports']);
  }

  goToSettings() {
    this.router.navigate(['/settings']);
  }

}