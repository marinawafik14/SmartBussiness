import type { PagedAndSortedResultRequestDto } from '@abp/ng.core';

export interface CreateUpdateEmployeeDto {
  name?: string;
  email?: string;
  phone?: string;
}

export interface EmployeeDto {
  id?: string;
  name?: string;
  email?: string;
}

export interface EmployeeFilterDto extends PagedAndSortedResultRequestDto {
  searchKeyword?: string | null;
  isActive?: boolean | null;
}
