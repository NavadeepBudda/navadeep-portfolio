import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ activePage }) => {
  const linkStyle = (isActive, color = '#111') => ({
    color: isActive ? '#cc0000' : color,
    textDecoration: isActive ? 'underline' : 'none',
    fontWeight: isActive ? 'bold' : 'normal',
    cursor: 'pointer'
  });

  return (
    <header className="header-section">
      <nav className="top-nav text-center">
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.9rem' }}>
          <li>
            <Link to="/" style={linkStyle(activePage === 'home')}>Home</Link>
          </li>
          <li>
            <a href="/#writing" style={linkStyle(false)}>Writing</a>
          </li>
          <li>
            <a href="/#crosswords" style={linkStyle(false)}>Crosswords</a>
          </li>
          <li>
            <Link to="/now" style={linkStyle(activePage === 'now')}>Now</Link>
          </li>
          <li><span style={{ color: '#666' }}>●</span></li>
        </ul>
      </nav>
      {activePage !== 'now' && (
        <>
          <hr style={{ margin: '0 0 2rem 0', borderColor: '#999' }} />
          <h1>Henry Josephson</h1>
        </>
      )}
      {activePage === 'now' && (
        <hr style={{ margin: '0 0 2rem 0', borderColor: '#999' }} />
      )}
    </header>
  );
};

export default Header;
