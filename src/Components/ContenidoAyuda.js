import React from 'react';
import ImageDisplay from './Imagenes';

function ContenidoAyuda({ info }) {
  
  return (
    <div className="contenido">
      <h1>{info.title}</h1>
      <p>{info.content}</p>
      
      {/* Componente reutilizable para la imagen */}
      <ImageDisplay src={info.image} alt={info.title} />
    </div>
  );
}

export default ContenidoAyuda;