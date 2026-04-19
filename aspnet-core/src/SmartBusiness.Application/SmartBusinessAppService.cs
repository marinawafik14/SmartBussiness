using System;
using System.Collections.Generic;
using System.Text;
using SmartBusiness.Localization;
using Volo.Abp.Application.Services;

namespace SmartBusiness;

/* Inherit your application services from this class.
 */
public abstract class SmartBusinessAppService : ApplicationService
{
    protected SmartBusinessAppService()
    {
        LocalizationResource = typeof(SmartBusinessResource);
    }
}
