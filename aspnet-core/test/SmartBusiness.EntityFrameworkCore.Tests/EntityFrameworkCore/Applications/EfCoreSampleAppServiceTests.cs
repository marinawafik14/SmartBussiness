using SmartBusiness.Samples;
using Xunit;

namespace SmartBusiness.EntityFrameworkCore.Applications;

[Collection(SmartBusinessTestConsts.CollectionDefinitionName)]
public class EfCoreSampleAppServiceTests : SampleAppServiceTests<SmartBusinessEntityFrameworkCoreTestModule>
{

}
