using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace api.Migrations;

/// <inheritdoc />
public partial class _20261214212112_AddAuth0IdToUser : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Users_FirstName_LastName",
            table: "Users");

        migrationBuilder.AddColumn<string>(
            name: "Auth0Id",
            table: "Users",
            type: "TEXT",
            nullable: true);

        migrationBuilder.CreateIndex(
            name: "IX_Users_Auth0Id",
            table: "Users",
            column: "Auth0Id",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropIndex(
            name: "IX_Users_Auth0Id",
            table: "Users");

        migrationBuilder.DropColumn(
            name: "Auth0Id",
            table: "Users");

        migrationBuilder.CreateIndex(
            name: "IX_Users_FirstName_LastName",
            table: "Users",
            columns: new[] { "FirstName", "LastName" },
            unique: true);
    }
}
