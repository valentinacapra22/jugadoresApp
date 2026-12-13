import React, { useState, useEffect } from 'react';

function JugadorModal({ isOpen, onClose, onSave, jugadorActual, equipos }) {
  const [jugador, setJugador] = useState({ nombre: '', posicion: '', edad: '', equipoId: null });

  useEffect(() => {
    if (jugadorActual) {
      setJugador({ ...jugadorActual, equipoId: jugadorActual.equipoId || null });
    } else {
      setJugador({ nombre: '', posicion: '', edad: '', equipoId: null });
    }
  }, [jugadorActual, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJugador(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e) => {
    // Si se selecciona "Agente Libre", el valor es '', lo convertimos a null.
    const value = e.target.value === '' ? null : parseInt(e.target.value);
    setJugador(prev => ({...prev, equipoId: value}));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(jugador);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{jugadorActual ? 'Editar Jugador' : 'Crear Jugador'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre:</label>
            <input type="text" name="nombre" value={jugador.nombre} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Posición:</label>
            <input type="text" name="posicion" value={jugador.posicion} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Edad:</label>
            <input type="number" name="edad" value={jugador.edad} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Equipo:</label>
            <select name="equipoId" value={jugador.equipoId === null ? '' : jugador.equipoId} onChange={handleSelectChange}>
              <option value="">-- Agente Libre --</option>
              {equipos.map(e => (
                <option key={e.id} value={e.id}>{e.nombre}</option>
              ))}
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">Cancelar</button>
            <button type="submit" className="btn btn-primary">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default JugadorModal;