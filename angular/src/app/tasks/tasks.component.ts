import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Tasks } from '@proxy/src/proxy';
import { TaskFilterDto, TaskItemDto } from '@proxy/src/proxy/dtos/tasks-dto';
import { TaskStatus, taskStatusOptions } from '@proxy/src/proxy/enums-entityies/task-status.enum';
import { TaskService } from '@proxy/src/proxy/tasks/task.service';
import { BaseCoreModule } from "@abp/ng.core";
import { EmployeeService } from '@proxy/src/proxy/employees/employee.service';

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
  constructor(public _taskService: TaskService , public _employeeService: EmployeeService) {}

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
}