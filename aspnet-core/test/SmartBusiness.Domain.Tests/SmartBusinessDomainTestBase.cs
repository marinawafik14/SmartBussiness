using Volo.Abp.Modularity;

namespace SmartBusiness;

/* Inherit from this class for your domain layer tests. */
public abstract class SmartBusinessDomainTestBase<TStartupModule> : SmartBusinessTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
