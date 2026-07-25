import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {

  employees: Employee[] = [];

  constructor(
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  // ======================================
  // LOAD EMPLOYEES
  // ======================================

  loadEmployees(): void {

    this.employeeService.getEmployees().subscribe({

      next: (data: Employee[]) => {

        console.log('API DATA:', data);

        this.employees = data;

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
  // ACTIVE EMPLOYEES
  // ======================================

  get activeEmployees(): number {

    return this.employees.length;

  }


  // ======================================
  // TOTAL DEPARTMENTS
  // ======================================

  get totalDepartments(): number {

    const departments = this.employees
      .map(employee =>
        employee.department?.trim()
      )
      .filter(
        (department): department is string =>
          !!department
      );

    return new Set(departments).size;

  }


  // ======================================
  // NEW THIS MONTH
  // ======================================

  get newThisMonth(): number {

    const now = new Date();

    const currentMonth = now.getMonth();

    const currentYear = now.getFullYear();

    return this.employees.filter(employee => {

      if (!employee.hireDate) {

        return false;

      }

      const hireDate = new Date(
        employee.hireDate
      );

      return (

        hireDate.getMonth() === currentMonth &&

        hireDate.getFullYear() === currentYear

      );

    }).length;

  }


  // ======================================
  // ADD EMPLOYEE
  // ======================================

  goToAddEmployee(): void {

    this.router.navigate([
      '/employees/add'
    ]);

  }


  // ======================================
  // EDIT EMPLOYEE
  // ======================================

  editEmployee(
    id: number
  ): void {

    this.router.navigate([
      '/employees/edit',
      id
    ]);

  }


  // ======================================
  // DELETE EMPLOYEE
  // ======================================

  deleteEmployee(
    id: number
  ): void {

    if (
      confirm(
        'Are you sure you want to delete this employee?'
      )
    ) {

      this.employeeService
        .deleteEmployee(id)
        .subscribe({

          next: () => {

            console.log(
              'Employee deleted successfully'
            );

            this.loadEmployees();

          },

          error: (err) => {

            console.error(
              'Error deleting employee:',
              err
            );

          }

        });

    }

  }

}
