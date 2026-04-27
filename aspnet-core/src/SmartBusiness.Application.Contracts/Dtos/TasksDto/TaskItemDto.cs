using System;
using System.Collections.Generic;
using System.Text;
using Volo.Abp.Application.Dtos;
namespace SmartBusiness.Dtos.TasksDto
{
    public class TaskItemDto : AuditedEntityDto<Guid>
    {

        public string Title { get; set; }
        public string Description { get; set; }
        public EnumsEntityies.TaskStatus Status { get; set; }
        public Guid? EmployeeId { get; set; }
        public string? EmployeeName { get; set; }
      

    }


    public class CreateTaskDto : AuditedEntityDto<Guid>
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public Guid? EmployeeId { get; set; }
    }


    public class UpdateTaskDto : AuditedEntityDto<Guid>
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public EnumsEntityies.TaskStatus Status { get; set; }
        public Guid? EmployeeId { get; set; }
    } 
}
