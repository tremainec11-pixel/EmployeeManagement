import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';

import {
  Department,
  DepartmentService
} from '../../services/department.service';

import {
  Position,
  PositionService
} from '../../services/position.service';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent implements OnInit {

  departments: Department[] = [];
  positions: Position[] = [];

  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    department: '',
    position: '',
    salary: 0,
    hireDate: new Date().toISOString()
  };

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private positionService: PositionService,
    private router: Router
  ) {}

  ngOnInit(): void {

    // Cargar departamentos
    this.departmentService.getDepartments().subscribe({

      next: (data) => {

        this.departments = data;

      },

      error: (err) => {

        console.error(err);

      }

    });

    // Cargar posiciones
    this.positionService.getPositions().subscribe({

      next: (data) => {

        this.positions = data;

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  saveEmployee(): void {

    console.log(this.employee);

    this.employeeService
      .addEmployee(this.employee)
      .subscribe({

        next: () => {

          console.log('Employee created');

          this.router.navigate(['/employees']);

        },

        error: (err) => {

          console.log(JSON.stringify(err.error, null, 2));

        }

      });

  }

  goBack(): void {

    this.router.navigate(['/employees']);

  }

}