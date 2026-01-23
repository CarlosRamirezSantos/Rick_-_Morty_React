import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <--- Importamos esto como ella
import './index.css';
import { RickAndMortyApp } from './RickAndMortyApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Ella usa basename porque lo sube a GitHub Pages. 
        Si tú estás en local, puedes quitar 'basename' o dejarlo borrado. 
        Aquí te lo pongo sin basename para que no te falle en local. */}
    <BrowserRouter>
      <RickAndMortyApp />
    </BrowserRouter>
  </StrictMode>
);