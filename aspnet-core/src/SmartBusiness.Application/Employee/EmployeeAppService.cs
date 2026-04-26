using Microsoft.AspNetCore.Authorization;
using SmartBusiness.Dtos.EmployeesDtos;
using SmartBusiness.Entities.Employees;
using SmartBusiness.Permissions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Linq;
using Volo.Abp;
using Volo.Abp.Account;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;
using Volo.Abp.Domain.Entities.Auditing;
using Volo.Abp.Domain.Repositories;
namespace SmartBusiness.Employees
{
    public class EmployeeAppService : ApplicationService
    {
        private readonly IRepository<Employee, Guid> employeeRepo;
        public EmployeeAppService(IRepository<Employee, Guid> _employeeRepository)
        {
            this.employeeRepo = _employeeRepository;
        }
        //[Authorize(EmployeePermisions.View)]
        
        public async Task<PagedResultDto<EmployeeDto>> GetListAsync(EmployeeFilterDto input)
        {
            var query = await employeeRepo.GetQueryableAsync();

            // Search
            if (!string.IsNullOrWhiteSpace(input.SearchKeyword))
            {
                query = query.Where(e =>
                    e.Name.Contains(input.SearchKeyword) ||
                    e.Email.Contains(input.SearchKeyword));
            }

          
            if (input.IsActive.HasValue)
            {
                query = query.Where(e => e.IsActive == input.IsActive.Value);
            }

            var totalCount = await AsyncExecuter.CountAsync(query);

            var skip = input.SkipCount < 0 ? 0 : input.SkipCount;
            var take = input.MaxResultCount <= 0 ? 10 : input.MaxResultCount;

            var employees = await AsyncExecuter.ToListAsync(
                query
                .OrderBy(e => e.Name)
                .Skip(skip)
                .Take(take)
            );

            var result = employees.Select(e => new EmployeeDto
            {
                Id = e.Id,
                Name = e.Name,
                Email = e.Email,
                Phone = e.Phone,
                IsActive = e.IsActive ?? false
            }).ToList();

            return new PagedResultDto<EmployeeDto>(totalCount, result);
        }
        public async Task <EmployeeDto> CreateAsync(CreateUpdateEmployeeDto input )
        {
            var employee = new Employee
            {
                Name = input.Name,
                Email = input.Email,
                Phone = input.Phone
            };
            await employeeRepo.InsertAsync(employee , autoSave: true);
 
           var result = new EmployeeDto
            {
                Id = employee.Id,
                Name = employee.Name,
                Email = employee.Email,
                Phone = employee.Phone,
                IsActive =employee.IsActive ?? false
            };
            return result;


        }
        public async Task <EmployeeDto> UpdateAsync ( Guid id,CreateUpdateEmployeeDto input)
        {
           
            var employee = await employeeRepo.GetAsync(id);
            if (employee == null)
            {
                throw new UserFriendlyException("Employee not found");
            }
            employee.Name = input.Name;
            employee.Email = input.Email;
            employee.Phone = input.Phone;

            await employeeRepo.UpdateAsync(employee, autoSave: true);
            var result = new EmployeeDto
            {
                Id = employee.Id,
                Name = employee.Name,
                Email = employee.Email,
                 Phone = employee.Phone,
                IsActive = employee.IsActive ?? false
            }; 
            return result;

        }
        public async Task DeleteAsync(Guid id) { 
                await employeeRepo.DeleteAsync(id);
           
        }

        public async Task<EmployeeDto> ChangeStatusEmployeeAsync(Guid id, ChangeStatusEmployeeDto changeStatus)
        {
            var employee = await employeeRepo.GetAsync(id);
            if(employee == null)
            {
                throw new UserFriendlyException("employee not found");
            }
            employee.IsActive = changeStatus.IsActive;

            await employeeRepo.UpdateAsync(employee, autoSave: true);

            return new EmployeeDto
            {
                Name = employee.Name,
                Email = employee.Email,
                Phone = employee.Phone,
                IsActive = true,

            };


        } 
        

    }
}
