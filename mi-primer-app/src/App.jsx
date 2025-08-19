// src/App.jsx

import { useState } from 'react'; 
import{ Link, Outlet } from 'react-router-dom';
import './App.css'; 
import Contador from './componentes/Leccion-01/Contador'; // Importamos el componente Contador  
import UseState from './componentes/Leccion-02/FormularioRegistro'; // Importamos el componente UseState
import FormularioRegistroUno from './componentes/Leccion-03/FormularioRegistroUno';
import ListaDeUsuarios from './componentes/Leccion-04/ListadoUsuarios'; // Importamos el componente ListaDeUsuarios
import FetchingData from './componentes/Leccion-05/FetchingData';
import FormularioConAPI from './componentes/Leccion-06/FormularioConApi';
import ListaConActualizacion from './componentes/Leccion-07/ListaConActualizacion';
import ListaConActualizacionUno from './componentes/Leccion-07.1/ListaConActualizacionUno'; // Importamos el componente ListaConActualizacionUno
import { TemaProvider } from './componentes/Leccion-09/TemaContext';
import { DataContextProvider } from './componentes/Contexts/dataContext';
function App() {
  
  return (
    <div className="App">      
      <nav>
        <ul>
          <li>
            <Link to="/">Inicio</Link>
          </li>
          <li>
            <Link to="/usuarios">Usuarios</Link>
          </li>
        </ul>
      </nav>

      <TemaProvider>
        <DataContextProvider>
          {/* Aquí es donde se renderizará el componente de la ruta actual */}
          <Contador />
          <Outlet />
        </DataContextProvider>
      </TemaProvider>

      {/* Aquí puedes incluir los componentes que quieras mostrar en todas las páginas */}
    </div>
  );
}

export default App;