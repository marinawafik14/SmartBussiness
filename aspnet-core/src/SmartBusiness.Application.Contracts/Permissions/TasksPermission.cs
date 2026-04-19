using System;
using System.Collections.Generic;
using System.Text;

namespace SmartBusiness.Permissions
{
    public class TasksPermission
    {
        public const string groupName = SmartBusinessPermissions.GroupName + ".Task";

        public const string View = groupName + ".view";
        public const string Create = groupName + ".create";
        public const string Edit = groupName + ".edit";
        public const string Delete = groupName + ".delete";
    }
}
