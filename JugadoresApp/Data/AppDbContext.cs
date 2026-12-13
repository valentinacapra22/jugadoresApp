using System;
using System.Collections.Generic;
using JugadoresApp.Models;
using Microsoft.EntityFrameworkCore;

namespace JugadoresApp.Data
{
    public partial class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Equipo> Equipos { get; set; }
        public DbSet<Jugador> Jugadores { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Equipo>().ToTable("equipos");
            modelBuilder.Entity<Jugador>().ToTable("jugadores");

            base.OnModelCreating(modelBuilder); // importante mantenerlo
        }


        partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
    }
}
