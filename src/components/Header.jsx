import { Link, NavLink, useLocation } from 'react-router-dom';
import { ASSET_BASE, BRAND_NAME } from '../config/siteConfig';

const SECTION_MAP = {
  '/studio': 'about',
  '/work-in-progress': 'process',
  '/virtual-design': 'virtual-design',
};

export default function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  function handleNavClick(event, targetPath) {
    if (isHome && targetPath === '/') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const sectionId = SECTION_MAP[targetPath];
    if (isHome && sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    if (pathname === targetPath) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <header className="site-header" id="top">
      <Link
        className="brand"
        to="/"
        onClick={(e) => handleNavClick(e, '/')}
        aria-label={`${BRAND_NAME} home`}
      >
        <img
          src={`${ASSET_BASE}/designs-by-raj-logo.jpeg`}
          width="1206"
          height="413"
          alt={`${BRAND_NAME} — Interior / Exterior, Residential / Commercial Design`}
        />
      </Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end onClick={(e) => handleNavClick(e, '/')}>
          Home
        </NavLink>
        <NavLink to="/about" onClick={(e) => handleNavClick(e, '/about')}>
          About
        </NavLink>
        <NavLink to="/studio" onClick={(e) => handleNavClick(e, '/studio')}>
          Studio
        </NavLink>
        <NavLink to="/work-in-progress" onClick={(e) => handleNavClick(e, '/work-in-progress')}>
          Work in progress
        </NavLink>
        <NavLink to="/virtual-design" onClick={(e) => handleNavClick(e, '/virtual-design')}>
          Virtual design
        </NavLink>
        <NavLink
          className="nav-inquiry"
          to="/inquire"
          onClick={(e) => handleNavClick(e, '/inquire')}
        >
          Inquire
        </NavLink>
      </nav>
    </header>
  );
}
