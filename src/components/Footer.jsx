import { Link } from 'react-router-dom';
import { ASSET_BASE, BRAND_NAME, CONTACT, CREDIT } from '../config/siteConfig';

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
          </address>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Explore</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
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
