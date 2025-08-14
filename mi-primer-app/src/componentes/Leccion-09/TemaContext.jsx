// src/components/Leccion-09/TemaContext.jsx

import { createContext, useState } from 'react';

// 1. Creamos el contexto. Lo exportamos para usarlo en otros componentes.
export const TemaContext = createContext();

// 2. Creamos el componente Provider. Este envolverá a la aplicación.
export function TemaProvider({ children }) {
  const [tema, setTema] = useState('claro');

  const alternarTema = () => {
    setTema(prevTema => (prevTema === 'claro' ? 'oscuro' : 'claro'));
  };

  const valorDelContexto = { tema, alternarTema };

  return (
    // 3. Pasamos el valor del estado y la función para cambiarlo.
    <TemaContext.Provider value={valorDelContexto}>
      {children}
    </TemaContext.Provider>
  );
}