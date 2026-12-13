using System.ComponentModel.DataAnnotations;

namespace JugadoresApp.DTO
{
    public class JugadorDto
    {
        public string Nombre { get; set; }
        public string Posicion { get; set; }
        public int Edad { get; set; }
        public int? EquipoId { get; set; }
    }

}
