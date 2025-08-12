// src/components/Leccion-06/FormularioConAPI.jsx
import { useState } from 'react';

function FormularioConAPI() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  // 1. Agregamos un nuevo estado para manejar el estado de la petición.
  const [mensaje, setMensaje] = useState('');

  const handleNombreChange = (event) => setNombre(event.target.value);
  const handleCorreoChange = (event) => setCorreo(event.target.value);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMensaje('Enviando datos...'); // 2. Actualizamos el mensaje mientras se envía.

    const datos = { nombre, correo };

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST', // 3. Especificamos el método POST
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos), // 4. Convertimos el objeto a una cadena JSON
      });

      if (response.ok) {
        // La API de prueba siempre retorna un objeto con 'id'
        const data = await response.json(); 
        setMensaje(`¡Registro exitoso! ID de la publicación: ${data.id}`);
        setNombre('');
        setCorreo('');
      } else {
        setMensaje('Error al registrar. Intenta de nuevo.');
      }
    } catch (error) {
      setMensaje('Ocurrió un error de conexión.');
    }
  };

  return (
    <div className="formulario-card">
      <h1>Formulario con API `POST`</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre:</label>
          <input type="text" value={nombre} onChange={handleNombreChange} />
        </div>
        <div>
          <label>Correo:</label>
          <input type="email" value={correo} onChange={handleCorreoChange} />
        </div>
        <button type="submit">Registrar</button>
      </form>
      {/* 5. Mostramos el mensaje de estado al usuario */}
      {mensaje && <p>{mensaje}</p>} 
    </div>
  );
}

export default FormularioConAPI;