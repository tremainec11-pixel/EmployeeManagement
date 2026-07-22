import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  Department,
  DepartmentService
} from '../services/department.service';

import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent implements OnInit {

  // ======================================
  // DATA
  // ======================================

  departments: Department[] = [];

  employees: Employee[] = [];


  // ======================================
  // STATISTICS
  // ======================================

  totalEmployees = 0;

  activeDepartments = 0;


  // ======================================
  // CONSTRUCTOR
  // ======================================

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private router: Router
  ) {}


  // ======================================
  // INIT
  // ======================================

  ngOnInit(): void {

    this.loadDepartments();

    this.loadEmployees();

  }


  // ======================================
  // LOAD DEPARTMENTS
  // ======================================

  loadDepartments(): void {

    this.departmentService
      .getDepartments()
      .subscribe({

        next: (data: Department[]) => {

          console.log(
            'DEPARTMENTS API DATA:',
            data
          );

          if (data.length > 0) {

            console.log(
              'PRIMER DEPARTMENT:',
              data[0]
            );

          }

          this.departments = data;

          // Total de departamentos
          // Actualmente todos los departamentos
          // recibidos se consideran activos

          this.activeDepartments = data.length;

        },

        error: (error) => {

          console.error(
            'Error loading departments:',
            error
          );

        }

      });

  }


  // ======================================
  // LOAD EMPLOYEES
  // ======================================

  loadEmployees(): void {

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: Employee[]) => {

          console.log(
            'EMPLOYEES API DATA:',
            data
          );

          console.table(data);

          this.employees = data;

          this.totalEmployees = data.length;

        },

        error: (error) => {

          console.error(
            'Error loading employees:',
            error
          );

        }

      });

  }


  // ======================================
  // GET EMPLOYEE COUNT BY DEPARTMENT
  // ======================================

  getEmployeeCount(
    departmentName: string
  ): number {

    if (!departmentName) {

      return 0;

    }

    return this.employees.filter(

      employee =>
        employee.department?.trim().toLowerCase() ===
        departmentName.trim().toLowerCase()

    ).length;

  }


  // ======================================
  // ADD DEPARTMENT
  // ======================================

  addDepartment(): void {

    this.router.navigate([
      '/departments/add'
    ]);

  }


  // ======================================
  // EDIT DEPARTMENT
  // ======================================

  editDepartment(
    id: number
  ): void {

    this.router.navigate([
      '/departments/edit',
      id
    ]);

  }


  // ======================================
  // DELETE DEPARTMENT
  // ======================================

  deleteDepartment(
    id: number
  ): void {

    const confirmed = confirm(
      'Are you sure you want to delete this department?'
    );

    if (!confirmed) {

      return;

    }

    this.departmentService
      .deleteDepartment(id)
      .subscribe({

        next: () => {

          console.log(
            'Department deleted successfully'
          );

          // Recargar departamentos
          this.loadDepartments();

        },

        error: (error) => {

          console.error(
            'Error deleting department:',
            error
          );

        }

      });

      }
      }