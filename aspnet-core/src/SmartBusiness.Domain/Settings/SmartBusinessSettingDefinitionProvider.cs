using Volo.Abp.Settings;

namespace SmartBusiness.Settings;

public class SmartBusinessSettingDefinitionProvider : SettingDefinitionProvider
{
    public override void Define(ISettingDefinitionContext context)
    {
        //Define your own settings here. Example:
        //context.Add(new SettingDefinition(SmartBusinessSettings.MySetting1));
    }
}
