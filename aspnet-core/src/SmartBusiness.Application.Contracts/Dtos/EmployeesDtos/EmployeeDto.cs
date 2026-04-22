
using System;
using System.Collections.Generic;
using System.Text;


namespace SmartBusiness.Dtos.EmployeesDtos
{
    
    public  class EmployeeDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public bool? IsActive { get; set; }

    }
    public class CreateUpdateEmployeeDto
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }

    }

    public class ChangeStatusEmployeeDto
    {
        public  bool IsActive { get; set; }
    }
}
