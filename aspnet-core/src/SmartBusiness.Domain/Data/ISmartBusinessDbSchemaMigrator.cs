using System.Threading.Tasks;

namespace SmartBusiness.Data;

public interface ISmartBusinessDbSchemaMigrator
{
    Task MigrateAsync();
}
