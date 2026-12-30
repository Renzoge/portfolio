import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/variables.css';
import './styles/global.css';
import App from './App.jsx';

/**
 * Punto de entrada principal de React en Vite.
 * Se cargan las variables CSS y los estilos globales antes de renderizar la aplicación.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
