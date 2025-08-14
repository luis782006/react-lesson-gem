Este documento contiene los conceptos clave de cada lección que hemos cubierto para que puedas consultarlos rápidamente.

Lección 0: Componentes, Props y JSX
Componentes: Son los bloques de construcción de una interfaz de usuario. Son funciones de JavaScript que devuelven elementos de React (JSX).

props (Propiedades): Son los datos que se pasan de un componente padre a un componente hijo. Son inmutables.

JSX: Una extensión de sintaxis de JavaScript que permite escribir código que se asemeja a HTML. Se compila en llamadas a React.createElement.

Uso en App.jsx:
import TarjetaDeUsuario from './components/Leccion-00/TarjetaDeUsuario';

function App() {
  return (
    <TarjetaDeUsuario nombre="Luis" rol="Admin" />
  );
}

En el componente TarjetaDeUsuario.jsx:

function TarjetaDeUsuario({ nombre, rol }) {
  return (
    <div>
      <h2>{nombre}</h2>
      <p>{rol}</p>
    </div>
  );
}

Lección 1: Estado y useState
Estado (state): Es la "memoria" interna de un componente. Son datos que pueden cambiar y, cuando lo hacen, React vuelve a renderizar el componente.

useState Hook: Es la función de React que nos permite agregar estado a un componente. Devuelve un array con dos elementos: la variable de estado y una función para actualizarla.

Uso en Contador.jsx:

JavaScript

import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  const handleClick = () => setCount(count + 1);

  return (
    <button onClick={handleClick}>{count}</button>
  );
}
Lección 2: Eventos y Formularios
Manejadores de Eventos: Son funciones que se ejecutan en respuesta a una acción del usuario (por ejemplo, onClick, onChange, onSubmit).

event.preventDefault(): Se usa en formularios para evitar que la página se recargue, permitiendo a React manejar la lógica de envío.

Uso en FormularioRegistro.jsx:

JavaScript

const [nombre, setNombre] = useState('');

const handleSubmit = (event) => {
  event.preventDefault();
  console.log(nombre);
};

return (
  <form onSubmit={handleSubmit}>
    <input type="text" onChange={(e) => setNombre(e.target.value)} />
    <button type="submit">Enviar</button>
  </form>
);
Lección 3: Renderizado de Listas y la Prop key
Renderizado de Listas: Se utiliza el método .map() de JavaScript para iterar sobre un array de datos y devolver un componente por cada elemento.

Prop key: Una propiedad única y estable que React requiere en cada elemento cuando se renderiza una lista. Esto ayuda a React a identificar qué elementos han cambiado, mejorando el rendimiento.

Uso en ListadoUsuarios.jsx:

JavaScript

const usuarios = [{ id: 1, nombre: 'Ana' }, { id: 2, nombre: 'Pedro' }];

return (
  <ul>
    {usuarios.map(usuario => (
      <li key={usuario.id}>{usuario.nombre}</li>
    ))}
  </ul>
);
Lección 4: Obtener Datos con useEffect
useEffect Hook: Permite realizar "efectos secundarios" en un componente, como llamadas a APIs. Se ejecuta después de la renderización del componente.

Array de Dependencias ([]): Controla cuándo se ejecuta el efecto.

Uso para obtener datos una sola vez:

JavaScript

import { useState, useEffect } from 'react';

function FetchingData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('https://api.ejemplo.com/data')
      .then(response => response.json())
      .then(data => setData(data));
  }, []); // Array de dependencias vacío, se ejecuta una sola vez.
}
Lección 5: Peticiones POST y Actualización de Listas
Manejo de POST: Las peticiones para enviar datos a una API se deben llamar desde un manejador de eventos y no desde useEffect.

Actualización de Estado Local: Para actualizar la interfaz de forma eficiente sin "parpadeos", se debe modificar el estado del componente directamente con el nuevo dato retornado por la API.

Uso en FormularioConAPI.jsx:

JavaScript

const handleSubmit = async (event) => {
  // Código de la petición POST
  const response = await fetch('...', { method: 'POST', ... });
  const nuevoUsuario = await response.json();

  // Actualización local de la lista
  setUsuarios(prevUsuarios => [...prevUsuarios, nuevoUsuario]);
};


Lección 6: Inmutabilidad del Estado y el Spread Operator
Inmutabilidad del Estado: Para actualizar un estado que es un array o un objeto, siempre debes crear una nueva copia en lugar de modificar el original.

Spread Operator (...): Es la forma más común de crear una copia de un array o un objeto.

Uso para actualizar un array en el estado:

JavaScript

const miArray = ['a', 'b'];
const nuevoElemento = 'c';

// Crear un nuevo array para actualizar el estado
const nuevoArray = [...miArray, nuevoElemento]; // ['a', 'b', 'c']

setMiArray(nuevoArray); 

Lección 8: Navegación con React Router
React Router: Es una biblioteca estándar para crear rutas y gestionar la navegación entre páginas en aplicaciones de una sola página (SPA).

Componentes Clave:

<BrowserRouter>: Envuelve toda la aplicación y proporciona la funcionalidad de enrutamiento.

<Routes>: Define las áreas donde se renderizarán las rutas.

<Route>: Asocia una URL (path) con un componente (element).

<Link>: Un componente para crear enlaces de navegación. A diferencia de <a>, no recarga la página.

<Outlet>: Se utiliza para renderizar los componentes de las rutas hijas en un componente padre (layout).

Uso:
// main.jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="about" element={<AboutPage />} />
    </Route>
  </Routes>
</BrowserRouter>

// Layout.jsx
function Layout() {
  return (
    <div>
      <nav><Link to="/">Inicio</Link></nav>
      <Outlet /> {/* Aquí se renderiza HomePage o AboutPage */}
    </div>
  );
}