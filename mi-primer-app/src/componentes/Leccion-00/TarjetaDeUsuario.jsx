// src/TarjetaDeUsuario.jsx
//Importar los estilos
import './TarjetaDeUsuario.css'; // Opcional: crea un archivo de estilos
// Este componente recibe un objeto 'props' como argumento.
// Usamos la desestructuración de objetos para obtener
// directamente las propiedades que necesitamos (nombre y rol).
function TarjetaDeUsuario({ nombre, rol }) {
  return (
    <div class="contenedor">
      <h2>{nombre}</h2>
      <p>{rol}</p>
    </div>
  );
}

export default TarjetaDeUsuario;