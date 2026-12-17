import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/index.css';
import { App } from './App';
import { createContainer } from './container';
import { AppProviders } from './providers/AppProviders';

const rootElement = document.getElementById('root');

if (rootElement === null) {
  throw new Error('Elemento #root não encontrado no index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders container={createContainer()}>
      <App />
    </AppProviders>
  </StrictMode>,
);
