using Microsoft.AspNetCore.Authorization;
using SmartBusiness.Dtos.EmployeesDtos;
using SmartBusiness.Entities.Employees;
using SmartBusiness.Permissions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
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
      public async Task <PagedResultDto<EmployeeDto>>GetListAsync(EmployeeFilterDto input)
        {
            var query = await employeeRepo.GetQueryableAsync();
            if (!string.IsNullOrWhiteSpace(input.SearchKeyword))
            {
                query = query.Where(e => e.Name.Contains(input.SearchKeyword) || e.Email.Contains(input.SearchKeyword));
            }
            // filter by active
            if (input.IsActive.HasValue)
            {
                query = query.Where(e => e.IsActive == input.IsActive.Value);
                
            }
            var totalCount = await AsyncExecuter.CountAsync(query);
            var employees = await AsyncExecuter.ToListAsync(
                query.Skip(input.SkipCount).Take(input.MaxResultCount));

            return new PagedResultDto<EmployeeDto>(
                    totalCount,
                   ObjectMapper.Map<List<Employee>, List<EmployeeDto>>(employees)
                   );
        }
 
        

        public async Task <EmployeeDto> CreateAsync(CreateUpdateEmployeeDto input )
        {
            var employee = ObjectMapper.Map<CreateUpdateEmployeeDto, Employee>(input);
            await employeeRepo.InsertAsync(employee);
            return ObjectMapper.Map<Employee, EmployeeDto>(employee);
           

        }
        public async Task <EmployeeDto> UpdateAsync ( Guid id,CreateUpdateEmployeeDto input)
        {
           
            var employee = await employeeRepo.GetAsync(id);
            ObjectMapper.Map(input, employee);
            await employeeRepo.UpdateAsync(employee);
            return   ObjectMapper.Map<Employee, EmployeeDto>(employee);


        }
        public async Task DeleteAsync(Guid id) { 
                await employeeRepo.DeleteAsync(id);
           
        }



    }
}
