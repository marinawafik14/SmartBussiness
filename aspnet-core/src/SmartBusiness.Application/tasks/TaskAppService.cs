using Microsoft.AspNetCore.Authorization;
using SmartBusiness.Dtos.TasksDto;
using SmartBusiness.Entities.Employees;
using SmartBusiness.Entities.Tasks;
using SmartBusiness.Permissions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Text;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Repositories;

namespace SmartBusiness.tasks
{

    public class TaskAppService : ApplicationService
    {
        private readonly IRepository<TaskItem, Guid> _taskRepository;
        private readonly IRepository<Employee , Guid> _employeeRepository;

        public TaskAppService(IRepository<TaskItem, Guid> taskRepository , IRepository<Employee , Guid> employeeRepo)
        {
            _taskRepository = taskRepository;
            _employeeRepository = employeeRepo;
        }

        public async Task<PagedResultDto<TaskItemDto>> GetFilterListAsync(TaskFilterDto input)
        {
            var query = await _taskRepository.WithDetailsAsync(e => e.Employee);
            if (input.EmployeeId != Guid.Empty)
            {
                query = query.Where(x => x.EmployeeId == input.EmployeeId);
            }
            if (input.Status.HasValue)
            {
                query = query.Where(s => s.Status == input.Status);
            }

            if (!string.IsNullOrWhiteSpace(input.Keyword))
            {
                query = query.Where(x => x.Title.Contains(input.Keyword));
            }
            var totalCount = await AsyncExecuter.CountAsync(query);
            var tasks = await AsyncExecuter.ToListAsync(
                query.Skip(input.SkipCount).Take(input.MaxResultCount)

                );
            var result = tasks.Select(task => new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                EmployeeId = task.EmployeeId,
                EmployeeName = task.Employee?.Name
            }).ToList();
            return new PagedResultDto<TaskItemDto>(
            totalCount,
            result

            );
        }


        public async Task<TaskItemDto> GetAsync(Guid id)
        {
 
            var query = (await _taskRepository.WithDetailsAsync(e => e.Employee)).Cast<TaskItem>(); 
            var task = await AsyncExecuter.FirstOrDefaultAsync(query.Where(x => x.Id == id));
            if (task == null)
            {
                throw new UserFriendlyException("Task not found");
            }
            var taskDto = new TaskItemDto
           {
               Title = task.Title,
               Description = task.Description,
               Status = task.Status,
               EmployeeId = task.EmployeeId,
                EmployeeName = task.Employee?.Name
           };
           return taskDto;
        }

        public async Task<TaskItemDto> CreateAsync(CreateTaskDto taskDto)
        {
            if (taskDto.EmployeeId.HasValue)
            {
                var employee = await _employeeRepository.FindAsync(taskDto.EmployeeId.Value);

                if (employee == null)
                {
                    throw new UserFriendlyException("Employee not found");
                }
            }
            var task = new TaskItem
            {
                Title = taskDto.Title,
                Description = taskDto.Description,
                EmployeeId = taskDto.EmployeeId,
                Status = EnumsEntityies.TaskStatus.ToDo,
               
            };

           
            await _taskRepository.InsertAsync(task , autoSave: true);
         
            var taskDtoResult = new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                EmployeeId = task.EmployeeId,
                EmployeeName = null

            };
                return taskDtoResult;
        }

        public async Task<TaskItemDto> UpdateTaskAsync(Guid id, UpdateTaskDto taskDto)
        {

            var task = await _taskRepository.GetAsync(id);
            Employee employee = null;
            if (taskDto.EmployeeId.HasValue)
            {
                employee = await _employeeRepository.FindAsync(taskDto.EmployeeId.Value);

                if (employee == null)
                {
                    throw new UserFriendlyException("Employee not found");
                }
            }

            task.Title = taskDto.Title;
            task.Description = taskDto.Description;
            task.Status = taskDto.Status;
            task.EmployeeId = taskDto.EmployeeId;
            await _taskRepository.UpdateAsync(task);
           
            var taskDtoResult = new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                EmployeeId = task.EmployeeId,
                EmployeeName = task.Employee?.Name
            }; 
            return taskDtoResult;

        }

        public async Task DeleteAsync(Guid id)
        {
            await _taskRepository.DeleteAsync(id);
        }

        //[Authorize(TasksPermission.Edit)]
        public async Task<TaskItemDto> ChangeTaskStatus(Guid id , ChangeTaskStatusDto input)
        {
            var task = await _taskRepository.FirstAsync(x => x.Id == id);           
            var employee = await _employeeRepository.FindAsync((Guid)task.EmployeeId);
            task.Status = input.Status;

            await _taskRepository.UpdateAsync(task);
            var result = new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                EmployeeId = task.EmployeeId,
                EmployeeName = task.Employee?.Name ,
                Status = task.Status
            }; 
           return result;

        }


        public async Task<TaskItemDto> AssignTaskAsync(Guid id, AssignTaskDto input)
        {
            var task = await _taskRepository.GetAsync(id);
            var employee = await _employeeRepository.FindAsync(input.EmployeeId);
            if (employee == null)
            {
                throw  new UserFriendlyException("Employee not found");
            }
            if (task.EmployeeId == input.EmployeeId)
            {
                throw new UserFriendlyException("Task already assigned to this employee");
            }
            task.EmployeeId = employee.Id;
            await _taskRepository.UpdateAsync(task);

            var result = new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                EmployeeId = task.EmployeeId,
                EmployeeName = employee.Name,
                Status = task.Status
            };
            return result;
        }
       
        public async Task<TaskItemDto> UnAssignTaskAsync(Guid id )
        {
            var task = await _taskRepository.GetAsync(id);
            if (task.EmployeeId == null)
            {
                throw new UserFriendlyException("Task is already unassigned");
            }
            var previousEmployeeId = task.EmployeeId;
            task.EmployeeId = null;
            await _taskRepository.UpdateAsync(task);
            return new TaskItemDto
            {
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                EmployeeId = null,
                EmployeeName = null
            };

        }
        

    }
}
