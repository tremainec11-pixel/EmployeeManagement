import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quick-actions.component.html',
  styleUrls: ['./quick-actions.component.css']
})
export class QuickActionsComponent {

  actions = [

    {
      icon: '👤',
      title: 'Add Employee',
      description: 'Create a new employee',
      color: '#2563eb'
    },

    {
      icon: '🏢',
      title: 'Departments',
      description: 'Manage departments',
      color: '#8b5cf6'
    },

    {
      icon: '📊',
      title: 'Analytics',
      description: 'View statistics',
      color: '#22c55e'
    },

    {
      icon: '📄',
      title: 'Reports',
      description: 'Generate reports',
      color: '#f97316'
    }

  ];

}