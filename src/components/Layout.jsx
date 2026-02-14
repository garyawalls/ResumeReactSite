import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
  return (
    <div className="layout-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '1rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1>My Resume</h1>
          <nav>
            <Link to="/" style={{ color: 'white', fontWeight: 'bold' }}>Home</Link>
          </nav>
        </div>
      </header>
      
      <main style={{ flex: 1, padding: '2rem 0' }}>
        <div className="container">
          {children}
        </div>
      </main>

      <footer style={{ backgroundColor: 'var(--text-color)', color: 'white', padding: '1rem', textAlign: 'center' }}>
        <p>&copy; {new Date().getFullYear()} My Name. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
