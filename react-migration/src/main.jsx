import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/bootstrap.scss';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/custom.css';
import './i18n.js';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);