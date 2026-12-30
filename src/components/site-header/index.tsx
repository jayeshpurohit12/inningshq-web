import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_LINKS } from '../../data/business';
import { useIsDesktopMotion, useScrollProgressBar } from '../../hooks/useDesktop3D';
import { BrandMark } from '../brand-mark';
import './site-header.css';

export function SiteHeader() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const desktopMotion = useIsDesktopMotion();

  useScrollProgressBar(progressRef, desktopMotion);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/' && !hash;
    if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1);
    return pathname === to;
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <BrandMark tone="dark" />

        <nav className="site-nav" aria-label="Primary navigation">
          {SITE_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`site-nav__link${isActive(item.to) ? ' is-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link to="/contact" className="btn btn-primary site-header__cta">
            Get in Touch
          </Link>
          <button
            type="button"
            className="site-header__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav__inner">
            {SITE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`mobile-nav__link${isActive(item.to) ? ' is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
      <div ref={progressRef} className="site-header__progress" aria-hidden="true" />
    </header>
  );
}
