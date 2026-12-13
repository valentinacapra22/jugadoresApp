import React from 'react';

function ConfirmationModal({ isOpen, onClose, onConfirm, message }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Confirmación</h2>
        <p>{message}</p>
        <div className="modal-actions">
          <button onClick={onClose} className="btn btn-secondary">Cancelar</button>
          <button onClick={onConfirm} className="btn btn-danger">Eliminar</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;