// src/components/Leccion-05/FetchingData.jsx
import { useState, useEffect } from 'react';
import TarjetaDeUsuario from '../Leccion-00/TarjetaDeUsuario';

function FetchingData() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  // useEffect se ejecuta después de que el componente se renderiza.
  useEffect(() => {
    // 1. Definimos una función asíncrona para obtener los datos.
    const obtenerUsuarios = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        // 2. Actualizamos el estado 'usuarios' con los datos obtenidos.
        setUsuarios(data);
      } catch (error) {
        console.error("Error al obtener los datos:", error);
      } finally {
        // 3. Cuando termina la carga, actualizamos el estado 'cargando'.
        setCargando(false);
      }
    };
    
    // 4. Llamamos a la función para que se ejecute.
    obtenerUsuarios();
  }, []); // El array vacío [] indica que esto se ejecutará solo una vez al inicio.

  // Mostramos un mensaje de carga mientras se obtienen los datos.
  if (cargando) {
    return <h1>Cargando usuarios...</h1>;
  }

  return (
    <div>
      <h1>Lista de Usuarios (API)</h1>
      {usuarios.map(usuario => (
        <TarjetaDeUsuario
          key={usuario.id}
          nombre={usuario.name} // La API usa 'name' en lugar de 'nombre'
          rol={usuario.company.catchPhrase} // Usamos otro dato de la API para el rol
        />
      ))}
    </div>
  );
}

export default FetchingData;