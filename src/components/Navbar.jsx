import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const links = ['Home', 'About', 'Projects', 'Library', 'Contact'];
  const socials = [
    { label: 'in', href: 'https://www.linkedin.com/in/priyanshu-singh-365760223/' },
    { label: 'yt', href: 'https://www.youtube.com/@theanshu07/videos' },
    { label: 'ig', href: 'https://www.instagram.com/theanshu07/?hl=en' },
  ];

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <img src={logo} alt="Priyanshu Singh logo" className="logo-badge" />
          <span className="wordmark">Priyanshu Singh</span>
          <span className="brand-shapes" aria-hidden="true">
            <span className="brand-shape brand-shape-circle" />
            <span className="brand-shape brand-shape-triangle" />
            <span className="brand-shape brand-shape-square" />
            <span className="brand-shape brand-shape-diamond" />
            <span className="brand-shape brand-shape-dot" />
          </span>
        </Link>
        <button
          type="button"
          className={`nav-burger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map((label, i) => (
            <a
              key={label}
              href={isHome ? `#${label.toLowerCase()}` : `/#${label.toLowerCase()}`}
              className={isHome && i === 0 ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <Link
            to="/career"
            className={!isHome ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            Career
          </Link>
          <div className="social-icons nav-links-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                {s.label}
              </a>
            ))}
          </div>
        </nav>
        <div className="social-icons">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              {s.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Toggle day/night mode"
        >
          {theme === 'dark' ? '☀' : '☽'}
        </button>
      </div>
    </header>
  );
}
