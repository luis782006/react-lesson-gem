

import { useState } from 'react';


function Contador() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="contador-card">
      <h1>Contador con Estado</h1>
      <p>El valor actual es: {count}</p>
      <button onClick={handleClick}>Incrementar</button>
    </div>
  );
}

export default Contador;