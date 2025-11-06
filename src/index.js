import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import WeAnswerDispatch from './App';  // ← Changed from 'App' to 'WeAnswerDispatch'
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WeAnswerDispatch />
  </React.StrictMode>
);

reportWebVitals();
