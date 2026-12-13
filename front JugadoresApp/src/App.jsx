import React, { useState, useEffect } from 'react';
import './App.css';
import EquipoModal from './components/EquipoModal';
import JugadorModal from './components/JugadorModal';
import ConfirmationModal from './components/ConfirmationModal';

function App() {
  // Estados de datos
  const [equipos, setEquipos] = useState([]);
  const [jugadores, setJugadores] = useState([]);

  // Estados de UI (modales, filtros, etc.)
  const [isEquipoModalOpen, setIsEquipoModalOpen] = useState(false);
  const [isJugadorModalOpen, setIsJugadorModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  
  const [equipoActual, setEquipoActual] = useState(null);
  const [jugadorActual, setJugadorActual] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);

  const [equipoSeleccionadoId, setEquipoSeleccionadoId] = useState('');
  const [searchTermEquipo, setSearchTermEquipo] = useState('');
  const [searchTermJugador, setSearchTermJugador] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [currentView, setCurrentView] = useState('home');

  const API_BASE_URL = 'https://localhost:7199'; 

  // --- FUNCIONES DE OBTENCIÓN DE DATOS (FETCH) ---
  const fetchAllData = async () => {
    try {
      const [equiposRes, jugadoresRes] = await Promise.all([
        fetch(`${API_BASE_URL}/Equipos`),
        fetch(`${API_BASE_URL}/Jugadores`)
      ]);
      const equiposData = await equiposRes.json();
      const jugadoresData = await jugadoresRes.json();
      setEquipos(equiposData);
      setJugadores(jugadoresData);
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // --- MANEJO DE EQUIPOS ---
  const handleOpenEquipoModal = (equipo = null) => {
    setEquipoActual(equipo);
    setIsEquipoModalOpen(true);
  };

  const handleSaveEquipo = async (equipo) => {
    const method = equipo.id ? 'PUT' : 'POST';
    const url = equipo.id ? `${API_BASE_URL}/Equipos/${equipo.id}` : `${API_BASE_URL}/Equipos`;

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(equipo),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error del backend:', errorData);
        alert(`No se pudo guardar el equipo. Error: ${JSON.stringify(errorData.errors || errorData)}`);
        return;
      }
      
      fetchAllData();
      setIsEquipoModalOpen(false);
    } catch (error) {
      console.error('Error de red o de conexión:', error);
      alert('No se pudo conectar con el servidor.');
    }
  };

  const handleDeleteEquipo = async () => {
    if (!itemToDelete) return;
    try {
        const response = await fetch(`${API_BASE_URL}/Equipos/${itemToDelete.id}`, { method: 'DELETE' });
        if (!response.ok) {
            alert('No se pudo eliminar el equipo.');
            return;
        }
        fetchAllData();
    } catch (error) {
        alert('Error de conexión al eliminar el equipo.');
    } finally {
        setIsConfirmModalOpen(false);
        setItemToDelete(null);
    }
  };

  // --- MANEJO DE JUGADORES ---
  const handleOpenJugadorModal = (jugador = null) => {
    setJugadorActual(jugador);
    setIsJugadorModalOpen(true);
  };
  
  const handleSaveJugador = async (jugador) => {
    const method = jugador.id ? 'PUT' : 'POST';
    const url = jugador.id ? `${API_BASE_URL}/Jugadores/${jugador.id}` : `${API_BASE_URL}/Jugadores`;

    try {
      const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
              ...jugador,
              edad: parseInt(jugador.edad, 10)
          }),
      });

      if (!response.ok) {
        const errorData = await response.json(); 
        console.error('Error del backend:', errorData);
        alert(`No se pudo guardar el jugador. Error: ${JSON.stringify(errorData.errors || errorData)}`);
        return;
      }

      fetchAllData();
      setIsJugadorModalOpen(false);
    } catch (error) {
      console.error('Error de red o de conexión:', error);
      alert('No se pudo conectar con el servidor.');
    }
  };

  const handleDeleteJugador = async () => {
    if (!itemToDelete) return;
    try {
        const response = await fetch(`${API_BASE_URL}/Jugadores/${itemToDelete.id}`, { method: 'DELETE' });
        if (!response.ok) {
            alert('No se pudo eliminar el jugador.');
            return;
        }
        fetchAllData();
    } catch (error) {
        alert('Error de conexión al eliminar el jugador.');
    } finally {
        setIsConfirmModalOpen(false);
        setItemToDelete(null);
    }
  };

  // --- MANEJO DEL MODAL DE CONFIRMACIÓN ---
  const openConfirmModal = (item, type) => {
    setItemToDelete({ ...item, type });
    setIsConfirmModalOpen(true);
  };

  // --- LÓGICA DE FILTRADO ---
  const uniqueCountries = [...new Set(equipos.map(equipo => equipo.pais))];

  const equiposFiltrados = equipos.filter((equipo) => {
    const nombreMatch = equipo.nombre.toLowerCase().includes(searchTermEquipo.toLowerCase());
    const paisMatch = selectedCountry === '' || equipo.pais === selectedCountry;
    return nombreMatch && paisMatch;
  });

  const jugadoresFiltrados = jugadores
    .filter(jugador => {
      if (equipoSeleccionadoId === 'NULL') return jugador.equipoId == null;
      if (equipoSeleccionadoId !== '') return jugador.equipoId === parseInt(equipoSeleccionadoId);
      return true;
    })
    .filter(jugador =>
      jugador.nombre.toLowerCase().includes(searchTermJugador.toLowerCase())
    );

  // --- RENDERIZADO CONDICIONAL ---
  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="home-container">
            <h2 className="home-title">Selecciona una categoría para ver su información</h2>
            <div className="home-buttons">
              <button className="home-button-card" onClick={() => setCurrentView('equipos')}>
                <span className="home-button-icon">🏟️</span>
                <span className="home-button-text">Equipos</span>
              </button>
              <button className="home-button-card" onClick={() => setCurrentView('jugadores')}>
                <span className="home-button-icon">⚽</span>
                <span className="home-button-text">Jugadores</span>
              </button>
            </div>
          </div>
        );
      case 'equipos':
        return (
          <section>
            <div className="section-header">
              <div className="section-header-title">
                <button onClick={() => setCurrentView('home')} className="btn btn-back">← Volver</button>
                <h2>Lista de Equipos</h2>
              </div>
              <button onClick={() => handleOpenEquipoModal()} className="btn btn-primary">Crear Equipo</button>
            </div>
            <div className="equipo-filters-container">
              <input 
                type="text" 
                placeholder="Buscar por nombre..." 
                value={searchTermEquipo} 
                onChange={(e) => setSearchTermEquipo(e.target.value)} 
                className="search-input" 
              />
              <select 
                value={selectedCountry} 
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="filter-select"
              >
                <option value="">-- Todos los Países --</option>
                {uniqueCountries.map((pais) => (
                  <option key={pais} value={pais}>{pais}</option>
                ))}
              </select>
            </div>
            <ul className="item-list">
              {equiposFiltrados.map((equipo) => (
                <li key={equipo.id}>
                  <span><strong>{equipo.nombre}</strong> ({equipo.pais})</span>
                  <div className="item-actions">
                    <button onClick={() => handleOpenEquipoModal(equipo)} className="btn btn-secondary">Editar</button>
                    <button onClick={() => openConfirmModal(equipo, 'equipo')} className="btn btn-danger">Eliminar</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      case 'jugadores':
        return (
          <section>
            <div className="section-header">
              <div className="section-header-title">
                <button onClick={() => setCurrentView('home')} className="btn btn-back">← Volver</button>
                <h2>Jugadores</h2>
              </div>
              <button onClick={() => handleOpenJugadorModal()} className="btn btn-primary">Crear Jugador</button>
            </div>
            <div className="jugador-filters-container">
              <input type="text" placeholder="Buscar jugador..." value={searchTermJugador} onChange={(e) => setSearchTermJugador(e.target.value)} className="search-input" />
              <select value={equipoSeleccionadoId} onChange={(e) => setEquipoSeleccionadoId(e.target.value)}>
                <option value="">-- Todos los Equipos --</option>
                <option value="NULL">-- Agentes Libres --</option>
                {equipos.map((equipo) => (<option key={equipo.id} value={equipo.id}>{equipo.nombre}</option>))}
              </select>
            </div>
            <ul className="item-list">
              {jugadoresFiltrados.map((jugador) => (
                <li key={jugador.id}>
                  <span>{jugador.nombre} - {jugador.posicion} ({jugador.edad} años)
                    {jugador.equipoId ? (<span> | Equipo: {equipos.find((e) => e.id === jugador.equipoId)?.nombre || '...'}</span>) 
                    : (<span className="agente-libre"> | Agente Libre</span>)}
                  </span>
                  <div className="item-actions">
                    <button onClick={() => handleOpenJugadorModal(jugador)} className="btn btn-secondary">Editar</button>
                    <button onClick={() => openConfirmModal(jugador, 'jugador')} className="btn btn-danger">Eliminar</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="App">
      <EquipoModal isOpen={isEquipoModalOpen} onClose={() => setIsEquipoModalOpen(false)} onSave={handleSaveEquipo} equipoActual={equipoActual} />
      <JugadorModal isOpen={isJugadorModalOpen} onClose={() => setIsJugadorModalOpen(false)} onSave={handleSaveJugador} jugadorActual={jugadorActual} equipos={equipos} />
      <ConfirmationModal 
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={itemToDelete?.type === 'equipo' ? handleDeleteEquipo : handleDeleteJugador}
        message={`¿Estás seguro de que quieres eliminar a ${itemToDelete?.nombre}?`}
      />

      <header className="header-bar">
        <h1>Gestión de Equipos y Jugadores</h1>
      </header>
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;