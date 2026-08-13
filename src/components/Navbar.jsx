import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import ScrollProgress from './ScrollProgress.jsx';

const navItems = [
  { key: 'home', id: 'home' },
  { key: 'about', id: 'about' },
  { key: 'projects', id: 'projects' },
  { key: 'library', id: 'library' },
  { key: 'contact', id: 'contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { lang, setLang, t } = useLanguage();
  const isHome = pathname === '/';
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
          aria-label={t('nav.toggleMenu')}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={isHome ? `#${item.id}` : `/#${item.id}`}
              className={isHome && i === 0 ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
          <Link
            to="/career"
            className={!isHome ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            {t('nav.career')}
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
        <div className="lang-switch" role="group" aria-label={t('nav.language')}>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            EN
          </button>
          <button
            type="button"
            className={lang === 'hi' ? 'active' : ''}
            onClick={() => setLang('hi')}
          >
            हि
          </button>
        </div>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={t('nav.toggleTheme')}
        >
          {theme === 'dark' ? '☀' : '☽'}
        </button>
      </div>
      <ScrollProgress />
    </header>
  );
}
