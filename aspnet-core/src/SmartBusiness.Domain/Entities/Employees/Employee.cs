using System;
using System.Collections.Generic;
using System.Text;
using Volo.Abp.Domain.Entities.Auditing;

namespace SmartBusiness.Entities.Employees
{
    public class Employee : FullAuditedAggregateRoot <Guid>
    {
      
        public string Name { get; set; }
        public string Phone { get; set; }
        public string Email { get; set; }
        public Guid? UserId { get; set; }
        public bool? IsActive { get; set; }



    }
}
