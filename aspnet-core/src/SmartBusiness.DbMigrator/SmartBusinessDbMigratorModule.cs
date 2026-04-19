using SmartBusiness.EntityFrameworkCore;
using Volo.Abp.Autofac;
using Volo.Abp.Modularity;

namespace SmartBusiness.DbMigrator;

[DependsOn(
    typeof(AbpAutofacModule),
    typeof(SmartBusinessEntityFrameworkCoreModule),
    typeof(SmartBusinessApplicationContractsModule)
    )]
public class SmartBusinessDbMigratorModule : AbpModule
{
}
