import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import '@fontsource/anton/latin-400.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import 'lenis/dist/lenis.css';

import './styles/base.css';
import './styles/sections.css';
import './styles/modal.css';
import './styles/pages.css';
import './styles/responsive.css';

import App from './App';
import { basePath } from './config';
import { LeadProvider } from './lead/LeadProvider';
import { ScrollManager } from './components/ScrollManager';

const basename = basePath === '/' ? undefined : basePath;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <ScrollManager />
      <LeadProvider>
        <App />
      </LeadProvider>
    </BrowserRouter>
  </StrictMode>,
);
