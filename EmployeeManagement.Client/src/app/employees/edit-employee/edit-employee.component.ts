import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee';
import { DepartmentService } from '../../services/department.service';
import { PositionService } from '../../services/position.service';


@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './edit-employee.component.html',
  styleUrl: './edit-employee.component.css'
})
export class EditEmployeeComponent implements OnInit {


  employee: Employee = {

    id: 0,
    firstName: '',
    lastName: '',
    email: '',
    position: '',
    department: '',
    salary: 0,
    hireDate: ''

  };


  departments: any[] = [];

  positions: any[] = [];


  id!: number;


  constructor(

    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private positionService: PositionService,
    private route: ActivatedRoute,
    private router: Router

  ) {}



  ngOnInit(): void {


    this.id = Number(
      this.route.snapshot.paramMap.get('id')
    );


    // Cargar departamentos y posiciones

    this.loadDepartments();

    this.loadPositions();



    // Cargar empleado actual

    this.employeeService.getEmployee(this.id)
      .subscribe({

        next: (data) => {

  this.employee = {
    id: data.id,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    department: data.department ?? '',
    position: data.position ?? '',
    salary: data.salary,
    hireDate: data.hireDate
  };

  console.log('Employee loaded:', this.employee);

        },


        error: (err) => {

          console.error(
            'Error loading employee:',
            err
          );

        }

      });


  }




  loadDepartments(): void {


    this.departmentService.getDepartments()

      .subscribe({

        next: (data) => {

          this.departments = data;

        },


        error: (err) => {

          console.error(
            'Error loading departments:',
            err
          );

        }

      });


  }





  loadPositions(): void {


    this.positionService.getPositions()

      .subscribe({

        next: (data) => {

          this.positions = data;

        },


        error: (err) => {

          console.error(
            'Error loading positions:',
            err
          );

        }

      });


  }






  updateEmployee(): void {


    this.employeeService.updateEmployee(this.employee)

      .subscribe({

        next: () => {


          console.log(
            'Employee updated'
          );


          this.router.navigate([
            '/employees'
          ]);


        },


        error: (err) => {


          console.error(
            'Error updating employee:',
            err
          );


        }

      });


  }





  goBack(): void {


    this.router.navigate([
      '/employees'
    ]);


  }


}