// src/components/Leccion-06/ListaConActualizacion.jsx

import { useState, useEffect } from 'react';
import TarjetaDeUsuario from '../Leccion-00/TarjetaDeUsuario';
import './ListaConActualizacion.css'; // Opcional: crea un archivo de estilos

function ListaConActualizacion() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState('');
  // 1. La clave: creamos una variable de estado para "disparar" la recarga.
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  // 2. El useEffect ahora depende de `refetchTrigger`.
  //    Se ejecutará al inicio y cada vez que `refetchTrigger` cambie.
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
  }, [refetchTrigger]); // <-- Aquí está el array de dependencias

  // 3. Función para manejar el envío del formulario.
  const handleAgregarUsuario = async (event) => {
    event.preventDefault();
    const nuevoUsuario = { name: nombre, email: rol }; // La API usa 'name' y 'email'
    
    try {
      await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoUsuario),
      });

      // 4. Si la petición es exitosa, actualizamos el estado `refetchTrigger`.
      //    Esto hará que el `useEffect` se ejecute de nuevo y recargue la lista.
      setRefetchTrigger(prev => prev + 1);
      setNombre('');
      setRol('');
    } catch (error) {
      console.error("Error al agregar el usuario:", error);
    }
  };

  if (cargando) {
    return <h1>Cargando usuarios...</h1>;
  }

  return (
    <div className="lista-container">
      <h1>Lista de Usuarios (Actualizable)</h1>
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

export default ListaConActualizacion;