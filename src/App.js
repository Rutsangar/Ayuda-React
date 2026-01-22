import React, { useState, useEffect } from 'react';
import MenuNavegacion from './Components/MenuNavegacion';
import ContenidoAyuda from './Components/ContenidoAyuda';
import './App.css';

function App() {
  const [secciones, setSecciones] = useState([]);
  const [seccionActual, setSeccionActual] = useState(null);

  useEffect(() => {
    fetch('/data.json')
      .then(respuesta => respuesta.json())
      .then(datos => {
        // Guardamos todas las secciones para generar el menú
        setSecciones(datos.sections);

        // Si hay datos seleccionamos el primero automáticamente para evitar errores visuales
        if (datos.sections && datos.sections.length > 0) {
          setSeccionActual(datos.sections[0]);
        }
      });
  }, []); // El [] vacío asegura que esto solo se ejecute una vez al cargar la página

  return (

    <div className="contenedor-app">
      {/* Menú lateral */}
      <MenuNavegacion
        lista={secciones}
        setSeccionActual={setSeccionActual}
      />

      {/* Contenido principal */}
      <ContenidoAyuda
        seccionActual={seccionActual}
      />
    </div>
  );
}

export default App;