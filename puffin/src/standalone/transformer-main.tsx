import React from 'react';
import ReactDOM from 'react-dom/client';
import { TransformerApp } from '@/standalone/TransformerApp';
import '@/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TransformerApp />
  </React.StrictMode>
);
