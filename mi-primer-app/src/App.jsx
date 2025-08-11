// src/App.jsx

import { useState } from 'react'; 
import './App.css'; 
import Contador from './componentes/Leccion-01/Contador'; // Importamos el componente Contador  
import UseState from './componentes/Leccion-02/FormularioRegistro'; // Importamos el componente UseState

function App() {
  
  return (
    <div className="App">
      <Contador />
      <UseState />
    </div>
  );
}

export default App;