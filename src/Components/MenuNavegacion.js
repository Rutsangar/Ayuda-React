import React from 'react';

function MenuNavegacion({ lista, setSeccionActual }) {


  return (
    <nav className="barra-lateral">
      <h2>Documentación</h2>
      <ul>
        {/* Recorremos la lista que nos manda App.js */}
        {lista.map((tema) => (
          <li key={tema.id}>
            <button onClick={() => setSeccionActual(tema)}>
              {tema.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default MenuNavegacion;