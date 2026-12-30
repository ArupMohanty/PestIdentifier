import React from 'react';
// Import createRoot from the new client package
import { createRoot } from 'react-dom/client';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import './index.css';

// 1. Get the root container
const container = document.getElementById('root');

// 2. Create a root
const root = createRoot(container!); // The '!' asserts that the container is not null

// 3. Render the app into the root
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

serviceWorkerRegistration.register();