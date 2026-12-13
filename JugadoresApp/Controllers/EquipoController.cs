using JugadoresApp.Data;
using JugadoresApp.Models;
using JugadoresApp.DTO;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

namespace JugadoresApp.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class EquiposController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EquiposController(AppDbContext context)
        {
            _context = context;
        }

        // GET /Equipos
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var equipos = await _context.Equipos.ToListAsync();
            return Ok(equipos);
        }

        // POST /Equipos (sin cambios)
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] EquipoDto equipoDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            var equipo = new Equipo
            {
                Nombre = equipoDto.Nombre,
                Pais = equipoDto.Pais
            };
            _context.Equipos.Add(equipo);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetById), new { id = equipo.Id }, equipo);
        }

        // GET /Equipos/{id} (sin cambios)
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var equipo = await _context.Equipos.FindAsync(id);
            if (equipo == null) return NotFound();
            return Ok(equipo);
        }

        // PUT /Equipos/{id} (sin cambios)
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] EquipoDto equipoDto)
        {
            var equipo = await _context.Equipos.FindAsync(id);
            if (equipo == null) return NotFound();

            equipo.Nombre = equipoDto.Nombre;
            equipo.Pais = equipoDto.Pais;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // --- MÉTODO DELETE ACTUALIZADO ---
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            // Carga el equipo y sus jugadores asociados
            var equipo = await _context.Equipos
                .Include(e => e.Jugadores)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (equipo == null)
            {
                return NotFound();
            }

            // Desvincula a cada jugador, asignando null a su EquipoId
            foreach (var jugador in equipo.Jugadores)
            {
                jugador.EquipoId = null;
            }

            // Elimina el equipo
            _context.Equipos.Remove(equipo);

            // Guarda todos los cambios en la base de datos
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}