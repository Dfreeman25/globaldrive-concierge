import React from 'react';
import { Link } from 'react-router-dom';

export default function WestAfrica() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#111', color: '#d4af37', minHeight: '100vh', padding: '2rem' }}>
      <h1>West Africa Concierge Exports</h1>
      <p>Trusted export solutions for Nigeria and Benin.</p>
      <p>We handle bulk shipments of Toyota, Lexus, SUVs, and popular exports tailored to your market.</p>
      <Link to="/" style={{ color: '#d4af37' }}>← Back Home</Link>
    </div>
  );
}
