Este documento contiene los conceptos clave de cada lección que hemos cubierto para que puedas consultarlos rápidamente.

Lección 1: Componentes, Props y JSX
Componentes: Son los bloques de construcción de una interfaz de usuario. Son funciones de JavaScript que devuelven elementos de React (JSX).

props (Propiedades): Son los datos que se pasan de un componente padre a un componente hijo. Son inmutables dentro del componente hijo.

JSX: Una extensión de sintaxis de JavaScript que permite escribir código que se asemeja a HTML. Se compila en llamadas a React.createElement.

Uso: return <div>Hola, {props.nombre}</div>;

Lección 2: Estado y useState
Estado (state): Es la "memoria" interna de un componente. Son datos que pueden cambiar y, cuando lo hacen, React vuelve a renderizar el componente.

useState Hook: Es la función de React que nos permite agregar estado a un componente. Devuelve un array con dos elementos: la variable de estado y una función para actualizarla.

Uso: const [valor, setValor] = useState(valorInicial);

Lección 3: Eventos y Formularios
Manejadores de Eventos: Son funciones que se ejecutan en respuesta a una acción del usuario (por ejemplo, onClick, onChange, onSubmit).

event.preventDefault(): Se usa en formularios para evitar que la página se recargue, permitiendo a React manejar la lógica de envío.

Uso: <button onClick={handleClick}> y <form onSubmit={handleSubmit}>

Lección 4: Renderizado de Listas
key Prop: Una propiedad única y estable que React requiere en cada elemento cuando se renderiza una lista. Esto ayuda a React a identificar qué elementos han cambiado, mejorando el rendimiento.

Uso: {miArray.map(item => <MiComponente key={item.id} />)}

Lección 5: Obtener Datos con useEffect
useEffect Hook: Permite realizar "efectos secundarios", como llamadas a APIs. Se ejecuta después de la renderización del componente.

Array de Dependencias ([]): Controla cuándo se ejecuta el efecto.

[] (array vacío): Se ejecuta solo una vez después del primer render.

[dependencia]: Se ejecuta al inicio y cada vez que la dependencia cambia.

Lección 6: Actualización de Listas de forma Eficiente
Inmutabilidad del Estado: Para actualizar un estado que es un array o un objeto, siempre debes crear una nueva copia en lugar de modificar la original.

Spread Operator (...): Es la forma más común de crear una copia de un array o un objeto.

Uso: setMiArray([...miArray, nuevoElemento]);