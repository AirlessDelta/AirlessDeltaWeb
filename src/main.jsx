import React from 'react';
import ReactDOM from 'react-dom/client';
import { ReactLenis } from 'lenis/react';
import App from './App.jsx';
import 'lenis/dist/lenis.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ReactLenis root options={{ anchors: true, respectReducedMotion: true, smoothWheel: true }}>
      <App />
    </ReactLenis>
  </React.StrictMode>,
);
