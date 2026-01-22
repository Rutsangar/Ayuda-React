import React from 'react';

function Imagenes({ src, alt }) {
  if (!src) return null; // Si no hay imagen, no renderiza nada

  // Verificamos si la ruta de la imagen contiene "logo.svg"
  const esLogoReact = src.includes('logoReact.png');

  return (
    <div className={`contenedor-imagen ${esLogoReact ? 'sin-estilo' : ''}`}>
      <img src={src} alt={alt} className={esLogoReact ? "logo-giratorio" : ""} />
    </div>
  );
}

export default Imagenes;