import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '@proxy/src/proxy/employees';
import type { EmployeeDto, EmployeeFilterDto } from '@proxy/src/proxy/dtos/employees-dtos/models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { isActive, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [FormsModule, CommonModule , RouterLink],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss'],
})
export class EmployeesComponent implements OnInit {
  employees: EmployeeDto[] = [];
  allEmployees: EmployeeDto[] = [];
  searchText: string = '';
  filter: EmployeeFilterDto = {
    searchKeyword: '',
    isActive: null,
    sorting: 'name asc',
    skipCount: 0,
    maxResultCount: 10,
  };

  constructor(public _employeeService: EmployeeService , public router : Router) {}

  ngOnInit(): void {
    this.GetEmployees();
  }
  activeCount() {
    return this.allEmployees.filter(e => e.isActive).length;
  }
  inactiveCount() {
    return this.allEmployees.filter(e => !e.isActive).length;
  }
  totalCount() {
    return this.allEmployees.length;
  }

  GetEmployees() {
    this._employeeService.getList(this.filter).subscribe(result => {
      this.allEmployees = result.items ?? [];
      this.employees = [...this.allEmployees];
    });
  }

  changeStatus(employee: EmployeeDto) {
    const body = {
      isActive: !employee.isActive,
    };
    this._employeeService.changeStatusEmployee(employee.id!, body).subscribe(() => {
      this.GetEmployees();
    });
  }

  search() {
    const searchText = this.searchText.trim().toLowerCase();
    if (!searchText) {
      this.employees = [...this.allEmployees];
      return;
    }
    this.employees = this.allEmployees.filter(
      employee =>
        employee.name?.toLowerCase().includes(searchText) ||
        employee.email?.toLowerCase().includes(searchText) ||
        employee.phone?.toLowerCase().includes(searchText),
    );
  }
  employeeModel = {
  name: '',
  email: '',
  phone: '',
  isActive: true
};
saveEmployee() {
  this._employeeService.create(this.employeeModel).subscribe(() => {
    this.GetEmployees(); 
    this.closeModal();
  });
}

closeModal() {
  const modal = document.getElementById('employeeModal');
  (modal as any).classList.remove('show');
  document.body.classList.remove('modal-open');
}
}
