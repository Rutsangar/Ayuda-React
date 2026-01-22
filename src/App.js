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
        setSecciones(datos.sections);
        
        //Poner el primero por defecto
        if (datos.sections && datos.sections.length > 0) {
           setSeccionActual(datos.sections[0]); 
        }
      });
  }, []);

  return (
    <div className="contenedor-app">
      {/* Menú lateral */}
      <MenuNavegacion 
        lista={secciones} 
        onClick={setSeccionActual} 
      />
      
      {/* Contenido principal */}
      <ContenidoAyuda info={seccionActual} />
    </div>
  );
}

export default App;