// src/components/Formulario/FormularioRegistro.jsx
import { useState } from 'react';
import './FormularioRegistroUno.css'; // Podemos crear un archivo de estilos para este componente

function FormularioRegistroUno() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');

  const handleNombreChange = (event) => {
    setNombre(event.target.value);
  };
  
  const handleCorreoChange = (event) => {
    setCorreo(event.target.value);
  };

  // Funcion que se ejecutará al enviar el formulario
  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que la página se recargue al enviar el formulario
    // Aquí podrías enviar los datos a un servidor o realizar alguna acción
    console.log('Formulario enviado:', { nombre, correo });
    //resetear los campos del formulario
    setNombre('');
    setCorreo('');
  }

  return (
    <div className="formulario-card">
      <h1>Formulario de Registro</h1>

         {/* Los formularios cuenta con un evento predefinido llamado onSubmit para el envio de la informacion */}
         {/* Asignamos la funcion handleSubmit al evento */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre: </label>
          <input type="text" value={nombre} onChange={handleNombreChange} />
        </div>
        <div>
          <label>Correo: </label>
          <input type="email" value={correo} onChange={handleCorreoChange} />
        </div>
        {/* El boton de tipo submit enviara la informacion del formulario */}
        <button type="submit">Enviar</button>
      </form>
      
      <h3>Datos en tiempo real:</h3>
      <p>Nombre: {nombre}</p>
      <p>Correo: {correo}</p>
    </div>
  );
}

export default FormularioRegistroUno;