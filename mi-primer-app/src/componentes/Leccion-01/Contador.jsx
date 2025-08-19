

import { useState } from 'react';
import { dataContext } from '../Contexts/dataContext';
import { useContext } from 'react';


function Contador() {

  const { data } = useContext(dataContext);
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="contador-card">
      <h1>Contador con Estado</h1>
      <p>El valor actual es: {count}</p>
      <p>El valor de data por Context es: {data}</p>
      <button onClick={handleClick}>Incrementar</button>      
    </div>
  );
}

export default Contador;