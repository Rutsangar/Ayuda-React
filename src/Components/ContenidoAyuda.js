import React from 'react';
import ImageDisplay from './Imagenes';

function ContenidoAyuda({ seccionActual }) {

  if (!seccionActual) {
    return <div className="contenido"><p>Cargando información...</p></div>;
  }

  return (
    <div className="contenido">
      <h1>{seccionActual.title}</h1>
      <p>{seccionActual.content}</p>

      <ImageDisplay src={seccionActual.image} alt={seccionActual.title} />

    </div>
  );
}

export default ContenidoAyuda;