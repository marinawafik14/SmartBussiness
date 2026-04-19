using SmartBusiness.Localization;
using Volo.Abp.AspNetCore.Mvc;

namespace SmartBusiness.Controllers;

/* Inherit your controllers from this class.
 */
public abstract class SmartBusinessController : AbpControllerBase
{
    protected SmartBusinessController()
    {
        LocalizationResource = typeof(SmartBusinessResource);
    }
}
