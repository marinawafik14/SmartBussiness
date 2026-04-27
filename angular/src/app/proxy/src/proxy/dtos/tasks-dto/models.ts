import type { TaskStatus } from '../../enums-entityies/task-status.enum';
import type { AuditedEntityDto, PagedAndSortedResultRequestDto } from '@abp/ng.core';

export interface AssignTaskDto {
  employeeId?: string;
}

export interface ChangeTaskStatusDto {
  status?: TaskStatus;
}

export interface CreateTaskDto extends AuditedEntityDto<string> {
  title?: string;
  description?: string;
  employeeId?: string | null;
}

export interface TaskFilterDto extends PagedAndSortedResultRequestDto {
  keyword?: string | null;
  status?: TaskStatus | null;
  employeeId?: string;
}

export interface TaskItemDto extends AuditedEntityDto<string> {
  title?: string;
  description?: string;
  status?: TaskStatus;
  employeeId?: string | null;
  employeeName?: string | null;
}

export interface UpdateTaskDto extends AuditedEntityDto<string> {
  title?: string;
  description?: string;
  status?: TaskStatus;
  employeeId?: string | null;
}
