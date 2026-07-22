import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app-layout.component';

import { DashboardComponent } from './dashboard/dashboard.component';
import { EmployeesComponent } from './employees/employees.component';
import { AddEmployeeComponent } from './employees/add-employee/add-employee.component';
import { EditEmployeeComponent } from './employees/edit-employee/edit-employee.component';
import { PositionsComponent } from './positions/positions.component';
import { ReportsComponent } from './reports/reports.component';
import { SettingsComponent } from './settings/settings.component';
import { DepartmentsComponent } from './departments/departments.component';
import { AddPositionComponent } from './positions/add-position/add-position.component';
import { AddDepartmentComponent } from './departments/add-department/add-department.component';
export const routes: Routes = [

  {
    path: '',
    component: AppLayoutComponent,

    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        component: DashboardComponent
      },

      {
        path: 'employees',
        component: EmployeesComponent
      },

      {
        path: 'employees/add',
        component: AddEmployeeComponent
      },

      {
  path: 'employees/edit/:id',
  component: EditEmployeeComponent,
  title: 'Edit Employee'
},

      {
        path: 'positions',
        component: PositionsComponent
      },

      {
      path: 'positions/add',
      component: AddPositionComponent
      },
      {
      path: 'positions/edit/:id',
      component: AddPositionComponent
      },

      {
      path: 'departments/add',
      component: AddDepartmentComponent,
      title: 'ADD TEST'
      },

      {
      path: 'departments/edit/:id',
      component: AddDepartmentComponent
      },

      {
      path: 'departments',
      component: DepartmentsComponent
      },

      {
        path: 'reports',
        component: ReportsComponent
      },

      {
        path: 'settings',
        component: SettingsComponent
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];