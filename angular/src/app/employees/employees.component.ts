import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '@proxy/src/proxy/employees';
import type { EmployeeDto, EmployeeFilterDto } from '@proxy/src/proxy/dtos/employees-dtos/models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employees',
  imports: [FormsModule, CommonModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss'],
})
export class EmployeesComponent implements OnInit {
  employees: EmployeeDto[] = [];
  filter: EmployeeFilterDto = {
    searchKeyword: '',
    isActive: null,
    sorting: 'name asc',
    skipCount: 0,
    maxResultCount: 10,
  };

  constructor(public _employeeService: EmployeeService) {}

  ngOnInit(): void {
    this._employeeService.getList(this.filter).subscribe((result) => {
      this.employees = result.items ?? [];
      console.log(this.employees);
    });
  }
}

