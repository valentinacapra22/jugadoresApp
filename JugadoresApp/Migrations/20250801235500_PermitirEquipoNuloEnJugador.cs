using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JugadoresApp.Migrations
{
    /// <inheritdoc />
    public partial class PermitirEquipoNuloEnJugador : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_jugadores_equipos_equipoid",
                table: "jugadores");

            migrationBuilder.AlterColumn<int>(
                name: "equipoid",
                table: "jugadores",
                type: "integer",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "integer");

            migrationBuilder.AddForeignKey(
                name: "FK_jugadores_equipos_equipoid",
                table: "jugadores",
                column: "equipoid",
                principalTable: "equipos",
                principalColumn: "id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_jugadores_equipos_equipoid",
                table: "jugadores");

            migrationBuilder.AlterColumn<int>(
                name: "equipoid",
                table: "jugadores",
                type: "integer",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "integer",
                oldNullable: true);

            migrationBuilder.AddForeignKey(
                name: "FK_jugadores_equipos_equipoid",
                table: "jugadores",
                column: "equipoid",
                principalTable: "equipos",
                principalColumn: "id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
