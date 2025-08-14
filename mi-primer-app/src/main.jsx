import React from 'react'
import ReactDOM from 'react-dom/client'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PaginaPrincipal from './componentes/Leccion-08/PaginaPrincipal.jsx';
import PaginaUsuarios from './componentes/Leccion-08/PaginaUsuario.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 1. Usamos <Routes> para envolver todas las rutas */}
      <Routes>
        {/* 2. Definimos una ruta padre para nuestro layout, que es App */}
        <Route path="/" element={<App />}>
          {/* 3. Definimos las rutas anidadas. La ruta index es la página principal */}
          <Route index element={<PaginaPrincipal />} />
          <Route path="usuarios" element={<PaginaUsuarios />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
