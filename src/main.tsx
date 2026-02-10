import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyTheme } from './config/theme.ts';
import { defaultConfig } from './config/restaurant.ts';
import './index.css';
import App from './App.tsx';

applyTheme(defaultConfig.theme);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
