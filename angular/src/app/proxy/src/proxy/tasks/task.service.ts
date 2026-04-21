import { RestService, Rest } from '@abp/ng.core';
import type { PagedResultDto } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';
import type { AssignTaskDto, ChangeTaskStatusDto, CreateTaskDto, TaskFilterDto, TaskItemDto, UpdateTaskDto } from '../dtos/tasks-dto/models';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  assignTask = (id: string, input: AssignTaskDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'POST',
      url: `/api/app/task/${id}/assign-task`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  changeTaskStatusByIdAndInput = (id: string, input: ChangeTaskStatusDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'POST',
      url: `/api/app/task/${id}/change-task-status`,
      body: input,
    },
    { apiName: this.apiName,...config });
  

  create = (taskDto: CreateTaskDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'POST',
      url: '/api/app/task',
      body: taskDto,
    },
    { apiName: this.apiName,...config });
  

  delete = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, void>({
      method: 'DELETE',
      url: `/api/app/task/${id}`,
    },
    { apiName: this.apiName,...config });
  

  get = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'GET',
      url: `/api/app/task/${id}`,
    },
    { apiName: this.apiName,...config });
  

  getFilterList = (input: TaskFilterDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PagedResultDto<TaskItemDto>>({
      method: 'GET',
      url: '/api/app/task/filter-list',
      params: { keyword: input.keyword, status: input.status, employeeId: input.employeeId, sorting: input.sorting, skipCount: input.skipCount, maxResultCount: input.maxResultCount },
    },
    { apiName: this.apiName,...config });
  

  unAssignTask = (id: string, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'POST',
      url: `/api/app/task/${id}/un-assign-task`,
    },
    { apiName: this.apiName,...config });
  

  updateTask = (id: string, taskDto: UpdateTaskDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, TaskItemDto>({
      method: 'PUT',
      url: `/api/app/task/${id}/task`,
      body: taskDto,
    },
    { apiName: this.apiName,...config });
}