using Volo.Abp.Modularity;

namespace SmartBusiness;

[DependsOn(
    typeof(SmartBusinessApplicationModule),
    typeof(SmartBusinessDomainTestModule)
)]
public class SmartBusinessApplicationTestModule : AbpModule
{

}
