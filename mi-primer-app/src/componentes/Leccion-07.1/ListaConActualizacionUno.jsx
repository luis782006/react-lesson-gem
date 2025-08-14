// src/components/Leccion-06/ListaConActualizacion.jsx

import { useState, useEffect } from 'react';
import TarjetaDeUsuario from '../Leccion-00/TarjetaDeUsuario';
import './ListaConActualizacionUno.css';

function ListaConActualizacionUno() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('');

  // El useEffect ahora solo se ejecuta una vez, al inicio.
  useEffect(() => {
    const obtenerUsuarios = async () => {
      setCargando(true);
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsuarios(data);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      } finally {
        setCargando(false);
      }
    };
    obtenerUsuarios();
  }, []); // <-- El array de dependencias está vacío []

  const handleAgregarUsuario = async (event) => {
    event.preventDefault();
    const nuevoUsuario = { name: nombre, email: rol };
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoUsuario),
      });

      if (response.ok) {
        const data = await response.json(); 
        
        // 1. Tomamos el array actual de usuarios...
        // 2. Usamos el 'spread operator' (...) para crear una copia...
        // 3. Y le agregamos el nuevo usuario retornado por la API.
        //    ¡Esto es lo que evita el "parpadeo"!
        setUsuarios([...usuarios, { ...nuevoUsuario, id: data.id }]);
        
        setNombre('');
        setRol('');
      } else {
        console.error('Error al agregar el usuario.');
      }
    } catch (error) {
      console.error("Ocurrió un error de conexión:", error);
    }
  };

  if (cargando) {
    return <h1>Cargando usuarios...</h1>;
  }

  return (
    <div className="lista-container">
      <h1>Lista de Usuarios (Actualización Local)</h1>
      <form onSubmit={handleAgregarUsuario} className="agregar-form">
        <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <input type="text" placeholder="Rol" value={rol} onChange={(e) => setRol(e.target.value)} required />
        <button type="submit">Agregar Usuario</button>
      </form>
      <div className="tarjetas-container">
        {usuarios.map(usuario => (
          <TarjetaDeUsuario
            key={usuario.id}
            nombre={usuario.name}
            rol={usuario.email}
          />
        ))}
      </div>
    </div>
  );
}

export default ListaConActualizacionUno;