import { ASSET_BASE, BRAND_NAME, CONTACT, INSTAGRAM } from '../config/siteConfig';

export default function AboutSection({ headingAs = 'h2', id }) {
  const Heading = headingAs;

  return (
    <section className="section wrap about-founder-section" id={id} aria-labelledby="who-we-are-title">
      <header className="about-founder-intro">
        <p className="kicker">About</p>
        <Heading id="who-we-are-title">Who We Are</Heading>
      </header>

      <div className="about-founder-grid">
        <figure className="about-founder-media">
          <img
            src={`${ASSET_BASE}/about-founder-portrait.jpg`}
            width="760"
            height="980"
            alt={`RAJ, founder of ${BRAND_NAME}`}
          />
          <figcaption>RAJ · Founder</figcaption>
        </figure>

        <div className="about-founder-copy">
          <div className="about-founder-story">
            <p>
              {BRAND_NAME} is an interior design company located in Charlotte, NC that brings
              minimalistic yet elegant, and glamorous design into homes. RAJ has a very distinct
              style and a passion for design. Always having an eye for fashion and interiors she
              decided to change her career from health care to pursuing her passion for interior
              design — where she could continue to help people, this time to create a perfect space.
            </p>
            <p>
              In 2018, after finishing school at New York&apos;s Institute of Art and Design, she
              began her journey and her dream as an interior designer full time with the support of
              her husband and two children. Strongly influenced by art and fashion, RAJ believes that
              interior design is also a way to express yourself. The space she creates for a client
              expresses who they are while enhancing the function of the room — each piece carefully
              chosen to meet the needs and desires of each client.
            </p>
          </div>

          <div className="about-founder-meta">
            <a
              className="instagram-link"
              href={INSTAGRAM.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow ${BRAND_NAME} on Instagram (${INSTAGRAM.handle})`}
            >
              <svg
                width="17"
                height="17"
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
              <span>Follow on Instagram · {INSTAGRAM.handle}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="about-founder-facts">
        <div>
          <p className="about-fact-label">Studio</p>
          <p className="about-fact-value">{CONTACT.locationLabel}</p>
        </div>
        <div>
          <p className="about-fact-label">Practice</p>
          <p className="about-fact-value">Residential &amp; commercial</p>
        </div>
        <div>
          <p className="about-fact-label">Designing full time</p>
          <p className="about-fact-value">Since 2018</p>
        </div>
      </div>
    </section>
  );
}
