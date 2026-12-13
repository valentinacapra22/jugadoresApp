import React, { useState, useEffect } from 'react';

function EquipoModal({ isOpen, onClose, onSave, equipoActual }) {
  const [equipo, setEquipo] = useState({ nombre: '', pais: '' });

  useEffect(() => {
    if (equipoActual) {
      setEquipo(equipoActual);
    } else {
      setEquipo({ nombre: '', pais: '' });
    }
  }, [equipoActual, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEquipo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(equipo);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{equipoActual ? 'Editar Equipo' : 'Crear Equipo'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre:</label>
            <input
              type="text"
              name="nombre"
              value={equipo.nombre}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>País:</label>
            <input
              type="text"
              name="pais"
              value={equipo.pais}
              onChange={handleChange}
              required
            />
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

export default EquipoModal;