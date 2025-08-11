// src/components/Formulario/FormularioRegistro.jsx
import { useState } from 'react';
import './FormularioRegistro.css'; // Podemos crear un archivo de estilos para este componente

function FormularioRegistro() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  const handleNombreChange = (event) => {
    setNombre(event.target.value);
  };
  
  const handleCorreoChange = (event) => {
    setCorreo(event.target.value);
  };

  return (
    <div className="formulario-card">
      <h1>Formulario de Registro</h1>
      <form>
        <div>
          <label>Nombre: </label>
          <input type="text" value={nombre} onChange={handleNombreChange} />
        </div>
        <div>
          <label>Correo: </label>
          <input type="email" value={correo} onChange={handleCorreoChange} />
        </div>
      </form>
      
      <h3>Datos en tiempo real:</h3>
      <p>Nombre: {nombre}</p>
      <p>Correo: {correo}</p>
    </div>
  );
}

export default FormularioRegistro;