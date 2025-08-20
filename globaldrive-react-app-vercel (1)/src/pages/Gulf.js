import React from 'react';
import { Link } from 'react-router-dom';

export default function Gulf() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#111', color: '#d4af37', minHeight: '100vh', padding: '2rem' }}>
      <h1>Gulf Region Concierge Exports</h1>
      <p>Specializing in luxury exports for Kuwait, UAE, Saudi Arabia, and Qatar.</p>
      <p>We source Rolls Royce, Mercedes, BMW, and other elite vehicles with end-to-end concierge shipping.</p>
      <Link to="/" style={{ color: '#d4af37' }}>← Back Home</Link>
    </div>
  );
}
