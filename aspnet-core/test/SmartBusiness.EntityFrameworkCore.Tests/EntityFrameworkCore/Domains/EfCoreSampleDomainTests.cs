using SmartBusiness.Samples;
using Xunit;

namespace SmartBusiness.EntityFrameworkCore.Domains;

[Collection(SmartBusinessTestConsts.CollectionDefinitionName)]
public class EfCoreSampleDomainTests : SampleDomainTests<SmartBusinessEntityFrameworkCoreTestModule>
{

}
