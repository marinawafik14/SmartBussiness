using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using SmartBusiness.Data;
using Volo.Abp.DependencyInjection;

namespace SmartBusiness.EntityFrameworkCore;

public class EntityFrameworkCoreSmartBusinessDbSchemaMigrator
    : ISmartBusinessDbSchemaMigrator, ITransientDependency
{
    private readonly IServiceProvider _serviceProvider;

    public EntityFrameworkCoreSmartBusinessDbSchemaMigrator(
        IServiceProvider serviceProvider)
    {
        _serviceProvider = serviceProvider;
    }

    public async Task MigrateAsync()
    {
        /* We intentionally resolve the SmartBusinessDbContext
         * from IServiceProvider (instead of directly injecting it)
         * to properly get the connection string of the current tenant in the
         * current scope.
         */

        await _serviceProvider
            .GetRequiredService<SmartBusinessDbContext>()
            .Database
            .MigrateAsync();
    }
}
