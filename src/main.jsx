import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/league-spartan';
import '@fontsource-variable/figtree';
import './styles.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages already contain their HTML; `npm run dev` starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
