using Microsoft.Extensions.Localization;
using SmartBusiness.Localization;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Ui.Branding;

namespace SmartBusiness;

[Dependency(ReplaceServices = true)]
public class SmartBusinessBrandingProvider : DefaultBrandingProvider
{
    private IStringLocalizer<SmartBusinessResource> _localizer;

    public SmartBusinessBrandingProvider(IStringLocalizer<SmartBusinessResource> localizer)
    {
        _localizer = localizer;
    }

    public override string AppName => _localizer["AppName"];
}
