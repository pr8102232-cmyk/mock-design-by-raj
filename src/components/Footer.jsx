import { Link } from 'react-router-dom';
import { ASSET_BASE, BRAND_NAME, CONTACT, CREDIT, INSTAGRAM } from '../config/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer-wrap">
      <div className="wrap site-footer-grid">
        <div className="footer-brand-col">
          <Link className="footer-logo" to="/" aria-label={`Return to ${BRAND_NAME} home`}>
            <img
              src={`${ASSET_BASE}/designs-by-raj-logo.jpeg`}
              width="1206"
              height="413"
              alt={`${BRAND_NAME} — Interior / Exterior, Residential / Commercial Design`}
            />
          </Link>
          <p className="footer-tagline">
            Thoughtfully curated residential &amp; commercial interior and exterior design.
          </p>
          <address className="footer-contact">
            <a
              href={CONTACT.locationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${CONTACT.locationLabel} in Google Maps`}
            >
              {CONTACT.locationLabel}
            </a>
            <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
            <a
              className="footer-instagram"
              href={INSTAGRAM.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${BRAND_NAME} on Instagram (${INSTAGRAM.handle})`}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>{INSTAGRAM.handle}</span>
            </a>
          </address>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/studio">Studio &amp; Services</Link>
            </li>
            <li>
              <Link to="/work-in-progress">Work in Progress</Link>
            </li>
            <li>
              <Link to="/virtual-design">Virtual Interior Design</Link>
            </li>
            <li>
              <Link to="/inquire">Project Questionnaire</Link>
            </li>
          </ul>
        </nav>

        <nav className="footer-col" aria-label="Legal">
          <h3>Legal</h3>
          <ul>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-of-service">Terms of Service</Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="wrap site-footer-bottom">
        <p className="footer-copy">
          © {year} {BRAND_NAME}. All rights reserved.
        </p>
        <a
          className="credit-badge"
          href={CREDIT.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${CREDIT.label} ${CREDIT.name}`}
        >
          <span className="credit-dot" aria-hidden="true" />
          <span>{CREDIT.label}</span>
          <strong>{CREDIT.name}</strong>
        </a>
      </div>
    </footer>
  );
}
