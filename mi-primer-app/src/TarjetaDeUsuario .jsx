// src/TarjetaDeUsuario.jsx

// Este componente recibe un objeto 'props' como argumento.
// Usamos la desestructuración de objetos para obtener
// directamente las propiedades que necesitamos (nombre y rol).
function TarjetaDeUsuario({ nombre, rol }) {
  return (
    <div>
      <h2>{nombre}</h2>
      <p>{rol}</p>
    </div>
  );
}

export default TarjetaDeUsuario;