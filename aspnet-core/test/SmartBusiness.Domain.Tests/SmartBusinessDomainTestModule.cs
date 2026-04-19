using Volo.Abp.Modularity;

namespace SmartBusiness;

[DependsOn(
    typeof(SmartBusinessDomainModule),
    typeof(SmartBusinessTestBaseModule)
)]
public class SmartBusinessDomainTestModule : AbpModule
{

}
