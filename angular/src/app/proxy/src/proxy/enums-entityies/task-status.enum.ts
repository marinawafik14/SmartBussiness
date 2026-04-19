import { mapEnumToOptions } from '@abp/ng.core';

export enum TaskStatus {
  ToDo = 0,
  InProgress = 1,
  Done = 2,
}

export const taskStatusOptions = mapEnumToOptions(TaskStatus);
