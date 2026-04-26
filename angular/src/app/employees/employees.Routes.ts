import { Routes } from '@angular/router';

export const employeesRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./employees.component').then(m => m.EmployeesComponent),
  },
  {
    path: 'create',
    loadComponent: () => import('./create-employee/create-employee.component').then(m => m.CreateEmployeeComponent),
  }
 
];