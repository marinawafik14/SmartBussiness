using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SmartBusiness.Migrations
{
    /// <inheritdoc />
    public partial class alterPhoneColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "phone",
                table: "Employees",
                newName: "Phone");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Phone",
                table: "Employees",
                newName: "phone");
        }
    }
}
