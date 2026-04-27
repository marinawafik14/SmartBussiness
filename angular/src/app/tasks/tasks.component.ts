import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Tasks } from '@proxy/src/proxy';
import { CreateTaskDto, TaskFilterDto, TaskItemDto } from '@proxy/src/proxy/dtos/tasks-dto';
import { TaskStatus, taskStatusOptions } from '@proxy/src/proxy/enums-entityies/task-status.enum';
import { TaskService } from '@proxy/src/proxy/tasks/task.service';
import { BaseCoreModule } from "@abp/ng.core";
import { EmployeeService } from '@proxy/src/proxy/employees/employee.service';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-tasks',
  imports: [CommonModule, BaseCoreModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss'],
})
export class TasksComponent implements OnInit {
  tasks: TaskItemDto[] = [];
  dashboardTasks: TaskItemDto[] = [];
  TaskStatus = TaskStatus;
   isEditMode = false;
   selectedTaskId: string | null = null;
  taskStatusOptions = taskStatusOptions;
  employees : any[] = [];
  textSerch : string ='';
  filter: TaskFilterDto = {
    keyword: '',
    employeeId: '',
    status: undefined,
    skipCount: 0,
    maxResultCount: 10,
  };
  page = 1;
  totalRecords: number = 0;
  pageChange(newPage: number) {
    if (newPage < 1) return;
    this.page = newPage;
    this.filter.skipCount = (newPage - 1) * this.filter.maxResultCount;
    this.GetTasks();
  }
  constructor(public _taskService: TaskService , public _employeeService: EmployeeService ,   private toastr: ToastrService,) {}

  ngOnInit(): void {
    this.GetTasks();
    this.GetDashboardCount();
    this.employeesList();
  }
  GetTasks() {
    this._taskService.getFilterList(this.filter).subscribe(result => {
      this.tasks = result.items ?? [];
      this.totalRecords = result.totalCount ?? 0;
    });
  
  }

  GetDashboardCount(){
this._taskService.getFilterList({
  skipCount: 0,
  maxResultCount: 1000,
}).subscribe(result => {
  this.dashboardTasks = result.items ?? [];
});
  }
GetStatusText(status : TaskStatus): string{
switch(status){
  case TaskStatus.ToDo:
    return 'ToDo';
  case TaskStatus.InProgress:
    return 'In Progress';
  case TaskStatus.Done:
    return 'Done';
  default:
    return '';
}
}
GetStatusCount(status: TaskStatus): number{
  return this.dashboardTasks.filter(t => t.status === status).length; 
}
 employeesList(){
this._employeeService.getList({
  skipCount: 0,
  maxResultCount: 1000,
}).subscribe(result => {
  this.employees = result.items ?? [];
});
}
onFilterChange(){
  this.filter.skipCount = 0;
  this.GetTasks();
}
serch(){
  const searchText = this.textSerch.trim().toLowerCase();
  if(!searchText) {
   this.tasks=[...this.dashboardTasks];
return;
  }
  this.tasks = this.tasks.filter(t=> 
    (t.title?.toLowerCase().includes(searchText) ||
     t.description?.toLowerCase().includes(searchText) ||
      t.employeeName?.toLowerCase().includes(searchText) 
    
    ));
}
resetFilters(){
  this.textSerch = '';
  this.filter = {
    keyword: '',
    employeeId: '',
    status: undefined,
    skipCount: 0,
    maxResultCount: 10,
  };
  this.page = 1;
  this.GetTasks();
}

 taskModel: CreateTaskDto = {
    title: '',
    description: '',
    creationTime: undefined,
    employeeId: undefined
    
  };
 
   saveTask() {
      this._taskService.create(this.taskModel).subscribe(() => {
        this.taskModel = {
          title: '',
          description: '',
          creationTime: undefined,
          employeeId: undefined
        };
        this.GetTasks();
        this.GetDashboardCount();
        this.closeModal();
      });
    }
  
    closeModal() {
      const modal = document.getElementById('taskModal');
      (modal as any).classList.remove('show');
      document.body.classList.remove('modal-open');
    }
  
    openEdit(task: TaskItemDto) {
      this.isEditMode = true;
      this.selectedTaskId = task.id!;
  
      this.taskModel = {
        title: task.title ?? '',
        description: task.description ?? '',
        employeeId: task.employeeId ?? undefined,
        creationTime: task.creationTime ?? undefined
      };
    }
  
    openAdd() {
      this.isEditMode = false;
      this.selectedTaskId = null;
  
      this.taskModel = {
        title: '',
        description: '',
        creationTime: undefined,
        employeeId: undefined
      };
    }
    saveOrUpdate() {
      if (this.isEditMode) {
        this.updateTask();
      } else {
        this.saveTask();
      }
    }
  
    updateTask() {
      if (!this.selectedTaskId) return;
  
      this._taskService.updateTask(this.selectedTaskId, this.taskModel).subscribe(() => {
        this.GetTasks();
        this.GetDashboardCount();
  
        this.closeModal();
  
        this.isEditMode = false;
        this.selectedTaskId = null;
      });
    }
    DeleteTask(task: TaskItemDto) {
      Swal.fire({
        title: 'Are you sure?',
        text: `Delete ${task.title}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel',
      }).then(result => {
        if (result.isConfirmed) {
          this._taskService.delete(task.id!).subscribe({
            next: () => {
              this.GetTasks();
              this.GetDashboardCount();

              this.toastr.success(`${task.title} deleted successfully`, 'Deleted');
            },
  
            error: () => {
              this.toastr.error('Something went wrong while deleting', 'Error');
            },
          });
        }
      });
    }
}