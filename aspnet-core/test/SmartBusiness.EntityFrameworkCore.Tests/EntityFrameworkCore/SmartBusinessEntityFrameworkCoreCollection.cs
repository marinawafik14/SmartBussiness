using Xunit;

namespace SmartBusiness.EntityFrameworkCore;

[CollectionDefinition(SmartBusinessTestConsts.CollectionDefinitionName)]
public class SmartBusinessEntityFrameworkCoreCollection : ICollectionFixture<SmartBusinessEntityFrameworkCoreFixture>
{

}
