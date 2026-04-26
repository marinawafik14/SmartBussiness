import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '@proxy/src/proxy/employees';
import type {
  CreateUpdateEmployeeDto,
  EmployeeDto,
  EmployeeFilterDto,
} from '@proxy/src/proxy/dtos/employees-dtos/models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';
import { PaginationComponent } from '../shared/pagination/pagination.component';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-employees',
  imports: [FormsModule, CommonModule, NgxPaginationModule, PaginationComponent],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss'],
})
export class EmployeesComponent implements OnInit {
  employees: EmployeeDto[] = [];
  dashboardEmployees: EmployeeDto[] = [];
  isEditMode = false;
  selectedEmployeeId: string | null = null;
  searchText: string = '';
  filter: EmployeeFilterDto = {
    searchKeyword: '',
    isActive: null,
    sorting: 'name asc',
    skipCount: 0,
    maxResultCount: 10,
  };

  page = 1;
  totalRecords: number = 0;
  pageChange(newPage: number) {
    if (newPage < 1) return;
    this.page = newPage;
    this.filter.skipCount = (newPage - 1) * this.filter.maxResultCount;
    this.GetEmployees();
  }
  constructor(
    public _employeeService: EmployeeService,
    public router: Router,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.GetEmployees();
    this.GetDashboardCounts();
  }
  activeCount() {
    return this.dashboardEmployees.filter(e => e.isActive).length;
  }
  inactiveCount() {
    return this.dashboardEmployees.filter(e => !e.isActive).length;
  }
  totalCount() {
    return this.dashboardEmployees.length;
  }

  GetEmployees() {
    this._employeeService.getList(this.filter).subscribe(result => {
      this.employees = result.items ?? [];
      this.totalRecords = result.totalCount ?? 0;
    });
  }
  GetDashboardCounts() {
    this._employeeService
      .getList({
        skipCount: 0,
        maxResultCount: 1000,
      })
      .subscribe(result => {
        this.dashboardEmployees = result.items ?? [];
      });
  }

  changeStatus(employee: EmployeeDto) {
    const body = {
      isActive: !employee.isActive,
    };
    this._employeeService.changeStatusEmployee(employee.id!, body).subscribe(() => {
      this.GetEmployees();
      this.GetDashboardCounts();
    });
  }

  search() {
    const searchText = this.searchText.trim().toLowerCase();
    if (!searchText) {
      this.employees = [...this.dashboardEmployees];
      return;
    }
    this.employees = this.employees.filter(
      employee =>
        employee.name?.toLowerCase().includes(searchText) ||
        employee.email?.toLowerCase().includes(searchText) ||
        employee.phone?.toLowerCase().includes(searchText),
    );
  }
  employeeModel: CreateUpdateEmployeeDto = {
    name: '',
    email: '',
    phone: '',
  };
  saveEmployee() {
    this._employeeService.create(this.employeeModel).subscribe(() => {
      this.employeeModel = {
        name: '',
        email: '',
        phone: '',
      };
      this.GetEmployees();
      this.GetDashboardCounts();
      this.closeModal();
    });
  }

  closeModal() {
    const modal = document.getElementById('employeeModal');
    (modal as any).classList.remove('show');
    document.body.classList.remove('modal-open');
  }

  openEdit(employee: EmployeeDto) {
    this.isEditMode = true;
    this.selectedEmployeeId = employee.id!;

    this.employeeModel = {
      name: employee.name ?? '',
      email: employee.email ?? '',
      phone: employee.phone ?? '',
    };
  }

  openAdd() {
    this.isEditMode = false;
    this.selectedEmployeeId = null;

    this.employeeModel = {
      name: '',
      email: '',
      phone: '',
    };
  }
  saveOrUpdate() {
    if (this.isEditMode) {
      this.updateEmployee();
    } else {
      this.saveEmployee();
    }
  }

  updateEmployee() {
    if (!this.selectedEmployeeId) return;

    this._employeeService.update(this.selectedEmployeeId, this.employeeModel).subscribe(() => {
      this.GetEmployees();
      this.GetDashboardCounts();

      this.closeModal();

      this.isEditMode = false;
      this.selectedEmployeeId = null;
    });
  }
  DeleteEmployee(employee: EmployeeDto) {
    Swal.fire({
      title: 'Are you sure?',
      text: `Delete ${employee.name}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
    }).then(result => {
      if (result.isConfirmed) {
        this._employeeService.delete(employee.id!).subscribe({
          next: () => {
            this.GetEmployees();
            this.GetDashboardCounts();

            this.toastr.success(`${employee.name} deleted successfully`, 'Deleted');
          },

          error: () => {
            this.toastr.error('Something went wrong while deleting', 'Error');
          },
        });
      }
    });
  }
}
