import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  Department,
  DepartmentService
} from '../../services/department.service';

@Component({
  selector: 'app-add-department',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './add-department.component.html',
  styleUrl: './add-department.component.css'
})
export class AddDepartmentComponent implements OnInit {

  isEditMode = false;
  departmentId: number | null = null;

  pageTitle = 'Add Department';
  buttonText = 'Save Department';

  department: Department = {
    name: '',
    description: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.departmentId = Number(id);

      this.pageTitle = 'Edit Department';
      this.buttonText = 'Update Department';

      this.loadDepartment();
    }
  }

  loadDepartment(): void {

    if (!this.departmentId) {
      return;
    }

    this.departmentService.getDepartment(this.departmentId).subscribe({

      next: (data) => {

        this.department = {
          id: data.id,
          name: data.name,
          description: data.description
        };

      },

      error: (err) => {

        console.error('Error loading department:', err);

      }

    });

  }

  saveDepartment(): void {

    if (!this.department.name.trim()) {
      alert('Department name is required');
      return;
    }

    // Solo enviar las propiedades que el API espera
    const body: Department = {
      name: this.department.name.trim(),
      description: this.department.description?.trim() || ''
    };

    console.log('BODY ENVIADO:', body);

    if (this.isEditMode && this.departmentId) {

      this.departmentService
        .updateDepartment(this.departmentId, body)
        .subscribe({

          next: () => {

            alert('Department updated successfully');
            this.router.navigate(['/departments']);

          },

          error: (err) => {

            console.log('====================');
            console.log('UPDATE ERROR');
            console.log(err);
            console.log('Status:', err.status);
            console.log('Response:', err.error);
            console.log('Validation Errors:', err.error?.errors);
            console.log('====================');

          }

        });

    } else {

      this.departmentService
        .addDepartment(body)
        .subscribe({

          next: () => {

            alert('Department created successfully');
            this.router.navigate(['/departments']);

          },

          error: (err) => {

            console.log('====================');
            console.log('CREATE ERROR');
            console.log(err);
            console.log('Status:', err.status);
            console.log('Response:', err.error);
            console.log('Validation Errors:', err.error?.errors);
            console.log('====================');

          }

        });

    }

  }

  cancel(): void {

    this.router.navigate(['/departments']);

  }

}