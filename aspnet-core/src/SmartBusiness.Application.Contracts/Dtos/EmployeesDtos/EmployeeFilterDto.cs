using System;
using System.Collections.Generic;
using System.Text;
using Volo.Abp.Application.Dtos;

namespace SmartBusiness.Dtos.EmployeesDtos
{
    public class EmployeeFilterDto : PagedAndSortedResultRequestDto
    {
        public string? SearchKeyword { get; set; }
        public bool? IsActive { get; set; }


    }
}
