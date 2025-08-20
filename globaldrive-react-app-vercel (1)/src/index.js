import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Gulf from './pages/Gulf';
import WestAfrica from './pages/WestAfrica';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/gulf" element={<Gulf />} />
      <Route path="/westafrica" element={<WestAfrica />} />
    </Routes>
  </BrowserRouter>
);
