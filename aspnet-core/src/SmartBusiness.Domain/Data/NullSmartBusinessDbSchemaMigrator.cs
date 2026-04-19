using System.Threading.Tasks;
using Volo.Abp.DependencyInjection;

namespace SmartBusiness.Data;

/* This is used if database provider does't define
 * ISmartBusinessDbSchemaMigrator implementation.
 */
public class NullSmartBusinessDbSchemaMigrator : ISmartBusinessDbSchemaMigrator, ITransientDependency
{
    public Task MigrateAsync()
    {
        return Task.CompletedTask;
    }
}
