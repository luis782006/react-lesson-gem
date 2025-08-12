// src/App.jsx

import { useState } from 'react'; 
import './App.css'; 
import Contador from './componentes/Leccion-01/Contador'; // Importamos el componente Contador  
import UseState from './componentes/Leccion-02/FormularioRegistro'; // Importamos el componente UseState
import FormularioRegistroUno from './componentes/Leccion-03/FormularioRegistroUno';
import ListaDeUsuarios from './componentes/Leccion-04/ListadoUsuarios'; // Importamos el componente ListaDeUsuarios
import FetchingData from './componentes/Leccion-05/FetchingData';
import FormularioConAPI from './componentes/Leccion-06/FormularioConApi';
import ListaConActualizacion from './componentes/Leccion-07/ListaConActualizacion';
import ListaConActualizacionUno from './componentes/Leccion-08/ListaConActualizacionUno'; // Importamos el componente ListaConActualizacionUno

function App() {
  
  return (
    <div className="App">      
      <ListaConActualizacionUno/>
    </div>
  );
}

export default App;