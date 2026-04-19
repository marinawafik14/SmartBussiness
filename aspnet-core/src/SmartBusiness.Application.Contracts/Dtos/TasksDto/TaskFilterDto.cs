using System;
using System.Collections.Generic;
using System.Text;
using Volo.Abp.Application.Dtos;

namespace SmartBusiness.Dtos.TasksDto
{
    public class TaskFilterDto : PagedAndSortedResultRequestDto
    {
        public string? Keyword { get; set; }
        public EnumsEntityies.TaskStatus? Status { get; set; }
        public Guid EmployeeId { get; set; }
    }
}
