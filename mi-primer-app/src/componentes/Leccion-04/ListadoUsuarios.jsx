// src/components/Lista/ListaDeUsuarios.jsx

import React from 'react';
import TarjetaDeUsuario from '../Leccion-00/TarjetaDeUsuario'; // Importamos el componente que ya creaste

function ListaDeUsuarios() {
  // 1. Array de datos. En una aplicación real, estos datos vendrían de una API.
  const usuarios = [
    { nombre: 'Juan Pérez', rol: 'Desarrollador Web', id: 1 },
    { nombre: 'María García', rol: 'Diseñadora UX/UI', id: 2 },
    { nombre: 'Luis Sánchez', rol: 'Analista de Datos', id: 3 },
  ];

  return (
    <div className="lista-container">
      <h1>Lista de Usuarios</h1>
      {/* 2. Usamos el método .map() para iterar sobre el array de usuarios */}
      {usuarios.map(usuario => (
        // 3. Por cada usuario, devolvemos un componente TarjetaDeUsuario.
        // La clave única 'key' es un requisito de React y es muy importante.
        <TarjetaDeUsuario key={usuario.id} nombre={usuario.nombre} rol={usuario.rol} />
      ))}
    </div>
  );
}

export default ListaDeUsuarios;