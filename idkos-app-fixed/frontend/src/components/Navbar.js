import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🏠</span>
          <span style={styles.logoText}>id<strong>Kos</strong></span>
        </Link>

        {/* Desktop Nav */}
        <div style={styles.navLinks} className="hide-mobile">
          <Link to="/kos" style={{ ...styles.link, ...(isActive('/kos') ? styles.linkActive : {}) }}>
            Cari Kos
          </Link>
          {user && (
            <>
              <Link to="/dashboard" style={{ ...styles.link, ...(isActive('/dashboard') ? styles.linkActive : {}) }}>
                Dashboard
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ ...styles.link, color: '#F97316' }}>
                  Admin Panel
                </Link>
              )}
            </>
          )}
        </div>

        {/* Auth Buttons */}
        <div style={styles.actions} className="hide-mobile">
          {user ? (
            <div style={styles.userMenu}>
              <span style={styles.userName}>👤 {user.name}</span>
              <Link to="/profile" className="btn btn-outline btn-sm">Profil</Link>
              <button onClick={handleLogout} className="btn btn-danger btn-sm">Keluar</button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Masuk</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Daftar</Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          <Link to="/kos" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Cari Kos</Link>
          {user ? (
            <>
              <Link to="/dashboard" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/profile" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Profil</Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Admin Panel</Link>
              )}
              <button onClick={() => { handleLogout(); setMenuOpen(false); }} style={styles.mobileLinkBtn}>Keluar</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Masuk</Link>
              <Link to="/register" style={styles.mobileLink} onClick={() => setMenuOpen(false)}>Daftar</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: { background: 'white', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 },
  logo: { display: 'flex', alignItems: 'center', gap: 8 },
  logoIcon: { fontSize: 24 },
  logoText: { fontSize: 22, fontFamily: 'Plus Jakarta Sans', color: '#1B6CA8', letterSpacing: '-0.5px' },
  navLinks: { display: 'flex', gap: 28, alignItems: 'center' },
  link: { fontSize: 14, fontWeight: 500, color: '#374151', transition: 'color 0.2s' },
  linkActive: { color: '#1B6CA8', fontWeight: 700 },
  actions: { display: 'flex', gap: 10, alignItems: 'center' },
  userMenu: { display: 'flex', gap: 10, alignItems: 'center' },
  userName: { fontSize: 13, fontWeight: 600, color: '#374151' },
  hamburger: { display: 'none', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', padding: '4px 8px', '@media(maxWidth:768px)': { display: 'block' } },
  mobileMenu: { background: 'white', borderTop: '1px solid #E5E7EB', padding: '12px 20px 20px', display: 'flex', flexDirection: 'column', gap: 4 },
  mobileLink: { padding: '10px 12px', fontSize: 15, fontWeight: 500, color: '#374151', borderRadius: 8, display: 'block' },
  mobileLinkBtn: { padding: '10px 12px', fontSize: 15, fontWeight: 500, color: '#DC2626', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'Inter' }
};
