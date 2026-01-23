import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import { RickAndMortyApp } from './RickAndMortyApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RickAndMortyApp />
    </BrowserRouter>
  </StrictMode>
);