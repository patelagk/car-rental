import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { parseSeoCarsBootstrap } from './data/seo.ts';
import './index.css';

const initialSeoCars = parseSeoCarsBootstrap(
  document.getElementById('seo-bootstrap')?.textContent ?? null,
);

createRoot(document.getElementById('root')!).render(
  <App initialSeoCars={initialSeoCars} />,
);
