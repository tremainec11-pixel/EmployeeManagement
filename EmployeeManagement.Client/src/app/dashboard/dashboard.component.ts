import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EmployeeService } from '../services/employee.service';
import {
  DepartmentService,
  Department
} from '../services/department.service';

import { PositionService } from '../services/position.service';

import {
  Activity,
  ActivityService
} from '../services/activity.service';

import { Employee } from '../models/employee';

import { BarChartComponent } from '../components/charts/bar-chart/bar-chart.component';
import { QuickActionsComponent } from './sections/quick-actions/quick-actions.component';
import { AnalyticsHeaderComponent } from './sections/analytics-header/analytics-header.component';


@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    BarChartComponent,
    AnalyticsHeaderComponent,
    QuickActionsComponent
  ],

  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})


export class DashboardComponent implements OnInit {


  // ======================================
  // STATISTICS
  // ======================================

  totalEmployees = 0;

  activeEmployees = 0;

  totalDepartments = 0;

  totalPositions = 0;


  // ======================================
  // EMPLOYEES
  // ======================================

  employees: Employee[] = [];

  recentEmployees: Employee[] = [];

// ======================================
// EMPLOYEE SEARCH
// ======================================

searchTerm = '';

filteredEmployees: Employee[] = [];


  // ======================================
  // DEPARTMENTS
  // ======================================

  departments: Department[] = [];


  // ======================================
  // ACTIVITIES
  // ======================================

  activities: Activity[] = [];


  // ======================================
  // DASHBOARD STATS
  // ======================================

  stats = [
    {
      title: 'Total Employees',
      value: 0,
      icon: '👥',
      trend: '+0%',
      progress: 100,
      color: 'blue'
    },

    {
      title: 'Active Employees',
      value: 0,
      icon: '🟢',
      trend: '+0%',
      progress: 100,
      color: 'green'
    },

    {
      title: 'Departments',
      value: 0,
      icon: '🏢',
      trend: '+0%',
      progress: 100,
      color: 'purple'
    },

    {
      title: 'Positions',
      value: 0,
      icon: '💼',
      trend: '+0%',
      progress: 100,
      color: 'orange'
    }
  ];


  // ======================================
  // CONSTRUCTOR
  // ======================================

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private positionService: PositionService,
    private activityService: ActivityService,
    private router: Router
  ) {}


  // ======================================
  // INIT
  // ======================================

  ngOnInit(): void {

    this.loadEmployees();

    this.loadDepartments();

    this.loadPositions();

    this.loadActivities();

  }


  // ======================================
  // ADD EMPLOYEE
  // ======================================

  addEmployee(): void {

    console.log('ADD EMPLOYEE CLICKED');

    this.router.navigate(['/employees/add']);

  }


  // ======================================
  // VIEW ALL EMPLOYEES
  // ======================================

  viewAllEmployees(): void {

    this.router.navigate(['/employees']);

  }


  // ======================================
  // LOAD EMPLOYEES
  // ======================================

  loadEmployees(): void {

    this.employeeService.getEmployees().subscribe({

      next: (data: Employee[]) => {

        // Save all employees

        this.employees = data;

        // Clear search results

        this.filteredEmployees = [];

        // Sort employees by ID
        // and show the latest 3

        this.recentEmployees = [...data]
          .sort((a, b) => {

            const idA = a.id ?? 0;

            const idB = b.id ?? 0;

            return idB - idA;

          })
          .slice(0, 3);


        // Total employees

        this.totalEmployees = data.length;


        // Currently all employees
        // are considered active

        this.activeEmployees = data.length;


        // Update dashboard cards

        this.updateStats();

      },


      error: (err) => {

        console.error(
          'Error loading employees:',
          err
        );

      }

    });

  }

// ======================================
// LOAD DEPARTMENTS
// ======================================

loadDepartments(): void {

  this.departmentService.getDepartments().subscribe({

    next: (data: Department[]) => {

      this.departments = data;

      this.totalDepartments = data.length;

      this.updateStats();

    },

    error: (err) => {

      console.error(
        'Error loading departments:',
        err
      );

    }

  });

}

// ======================================
// SEARCH EMPLOYEES
// ======================================

searchEmployees(): void {

  const search = this.searchTerm
    .trim()
    .toLowerCase();

  // If search is empty, hide results

  if (!search) {

    this.filteredEmployees = [];

    return;

  }

  // Filter employees

  this.filteredEmployees = this.employees
    .filter(employee => {

      const fullName =
        `${employee.firstName} ${employee.lastName}`
          .toLowerCase();

      const email =
        employee.email?.toLowerCase() ?? '';

      const department =
        employee.department?.toLowerCase() ?? '';

      const position =
        employee.position?.toLowerCase() ?? '';

      return (
        fullName.includes(search) ||
        email.includes(search) ||
        department.includes(search) ||
        position.includes(search)
      );

    })
    .slice(0, 5);

}


// ======================================
// OPEN EMPLOYEE
// ======================================

openEmployee(
  employee: Employee
): void {

  if (!employee.id) {

    return;

  }

  this.router.navigate([
    '/employees/edit',
    employee.id
  ]);

  // Clear search

  this.searchTerm = '';

  this.filteredEmployees = [];

}

  // ======================================
  // LOAD POSITIONS
  // ======================================

  loadPositions(): void {

    this.positionService.getPositions().subscribe({

      next: (data) => {

        this.totalPositions = data.length;

        this.updateStats();

      },


      error: (err) => {

        console.error(
          'Error loading positions:',
          err
        );

      }

    });

  }


  // ======================================
  // DEPARTMENT PERCENTAGE
  // ======================================

  getDepartmentPercentage(
    department: Department
  ): number {

    // Avoid division by zero

    if (this.totalEmployees === 0) {

      return 0;

    }


    // Count employees in department

    const count = this.employees.filter(

      employee =>

        employee.department?.trim().toLowerCase() ===
        department.name?.trim().toLowerCase()

    ).length;


    // Calculate percentage

    return Math.round(

      (count / this.totalEmployees) * 100

    );

  }


  // ======================================
  // GET EMPLOYEE COUNT
  // ======================================

  getDepartmentEmployeeCount(
    department: Department
  ): number {

    return this.employees.filter(

      employee =>

        employee.department?.trim().toLowerCase() ===
        department.name?.trim().toLowerCase()

    ).length;

  }

// ======================================
// LOAD ACTIVITIES
// ======================================

loadActivities(): void {

  this.activityService.getActivities().subscribe({

    next: (data: Activity[]) => {

      // Sort newest activities first

      this.activities = [...data]
        .sort((a, b) => {

          const dateA = new Date(
            a.createdAt ?? 0
          ).getTime();

          const dateB = new Date(
            b.createdAt ?? 0
          ).getTime();

          return dateB - dateA;

        })

        // Show only the latest 3 activities

        .slice(0, 3);

    },

    error: (err) => {

      console.error(
        'Error loading activities:',
        err
      );

    }

  });

}

// ======================================
// ACTIVITY DATE
// ======================================

getActivityDate(
activity: Activity
): string {


if (!activity.createdAt) {

  return '';

}


const activityDate = new Date(
  activity.createdAt
);

const today = new Date();


// Check if activity happened today

if (
  activityDate.toDateString() ===
  today.toDateString()
) {

  return 'Today';

}


// Check if activity happened yesterday

const yesterday = new Date();

yesterday.setDate(
  today.getDate() - 1
);


if (
  activityDate.toDateString() ===
  yesterday.toDateString()
) {

  return 'Yesterday';

}


// Show date for older activities

return activityDate.toLocaleDateString();

}



  // ======================================
  // UPDATE DASHBOARD STATS
  // ======================================

  updateStats(): void {

    this.stats = [

      {
        title: 'Total Employees',
        value: this.totalEmployees,
        icon: '👥',
        trend: '+0%',
        progress: 100,
        color: 'blue'
      },


      {
        title: 'Active Employees',
        value: this.activeEmployees,
        icon: '🟢',
        trend: '+0%',
        progress: 100,
        color: 'green'
      },


      {
        title: 'Departments',
        value: this.totalDepartments,
        icon: '🏢',
        trend: '+0%',
        progress: 100,
        color: 'purple'
      },


      {
        title: 'Positions',
        value: this.totalPositions,
        icon: '💼',
        trend: '+0%',
        progress: 100,
        color: 'orange'
      }

    ];

  }

}
