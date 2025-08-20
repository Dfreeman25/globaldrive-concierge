import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#000', color: '#d4af37', minHeight: '100vh', padding: '2rem' }}>
      <img src="/logo.png" alt="GlobalDrive Logo" style={{ width: '200px' }} />
      <h1>GlobalDrive Concierge Exports</h1>
      <p>Your premier auto export concierge service.</p>
      <nav>
        <Link to="/gulf" style={{ marginRight: '1rem', color: '#d4af37' }}>Gulf Region</Link>
        <Link to="/westafrica" style={{ color: '#d4af37' }}>West Africa</Link>
      </nav>
    </div>
  );
}
