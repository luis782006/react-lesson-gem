// src/components/Leccion-09/Contenido.jsx

import { useContext } from 'react';
import { TemaContext } from './TemaContext';


function Contenido() {
  // 1. Usamos el hook useContext para acceder a los datos del contexto.
  const { tema, alternarTema } = useContext(TemaContext);

  const estilo = {
    backgroundColor: tema === 'oscuro' ? '#333' : '#eee',
    color: tema === 'oscuro' ? '#eee' : '#333',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center',
    margin: '20px'
  };

  return (
    <div style={estilo}>
      <h2>Contenido del Tema</h2>
      <p>El tema actual es: {tema}</p>
      <button onClick={alternarTema}>Alternar Tema</button>
    </div>
  );
}

export default Contenido;