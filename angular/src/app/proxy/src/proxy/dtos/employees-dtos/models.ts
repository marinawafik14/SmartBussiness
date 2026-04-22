import type { PagedAndSortedResultRequestDto } from '@abp/ng.core';

export interface ChangeStatusEmployeeDto {
  isActive?: boolean;
}

export interface CreateUpdateEmployeeDto {
  name?: string;
  email?: string;
  phone?: string;
}

export interface EmployeeDto {
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  isActive?: boolean | null;
}

export interface EmployeeFilterDto extends PagedAndSortedResultRequestDto {
  searchKeyword?: string | null;
  isActive?: boolean | null;
}
