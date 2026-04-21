using SmartBusiness.Entities.Employees;
using SmartBusiness.EnumsEntityies;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;
using Volo.Abp.Domain.Entities;
namespace SmartBusiness.Entities.Tasks
{
    public class TaskItem : Entity<Guid>
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public EnumsEntityies.TaskStatus Status { get; set; }
        public Guid? EmployeeId { get; set; }
        public Employee Employee { get; set; }


    }
}
