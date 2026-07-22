import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-analytics-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics-header.component.html',
  styleUrls: ['./analytics-header.component.css']
})
export class AnalyticsHeaderComponent {

  constructor(private router: Router) {}

  goToAddEmployee(): void {
  console.log('Botón Add Employee presionado');
  this.router.navigate(['/employees/add']);
}

}