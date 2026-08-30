import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { IdeasProvider } from './context/IdeasContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <IdeasProvider>
          <App />
        </IdeasProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
