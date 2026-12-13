using JugadoresApp.Data;
using JugadoresApp.Models;
using JugadoresApp.DTO; // Asegúrate de tener este using
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

namespace JugadoresApp.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class JugadoresController : ControllerBase
    {
        private readonly AppDbContext _context;

        public JugadoresController(AppDbContext context)
        {
            _context = context;
        }

        // GET /Jugadores (Sin cambios)
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var jugadores = await _context.Jugadores.ToListAsync();
            return Ok(jugadores);
        }

        // --- MÉTODO POST CORREGIDO ---
        // Se añade [FromBody] para que la API sepa leer el JSON del cuerpo de la petición.
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] JugadorDto jugadorDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var jugador = new Jugador
            {
                Nombre = jugadorDto.Nombre,
                Posicion = jugadorDto.Posicion,
                Edad = jugadorDto.Edad,
                EquipoId = jugadorDto.EquipoId
            };

            _context.Jugadores.Add(jugador);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetById), new { id = jugador.Id }, jugador);
        }

        // --- MÉTODO PUT CORREGIDO ---
        // También se añade [FromBody] aquí.
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] JugadorDto jugadorDto)
        {
            var jugador = await _context.Jugadores.FindAsync(id);

            if (jugador == null)
                return NotFound();

            jugador.Nombre = jugadorDto.Nombre;
            jugador.Posicion = jugadorDto.Posicion;
            jugador.Edad = jugadorDto.Edad;
            jugador.EquipoId = jugadorDto.EquipoId;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // Otros métodos (GET por ID, DELETE) no necesitan cambios...
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var jugador = await _context.Jugadores.FindAsync(id);
            if (jugador == null) return NotFound();
            return Ok(jugador);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var jugador = await _context.Jugadores.FindAsync(id);
            if (jugador == null) return NotFound();
            _context.Jugadores.Remove(jugador);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}