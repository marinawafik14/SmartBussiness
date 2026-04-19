using Volo.Abp.Modularity;

namespace SmartBusiness;

public abstract class SmartBusinessApplicationTestBase<TStartupModule> : SmartBusinessTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
