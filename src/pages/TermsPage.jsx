import { Link } from 'react-router-dom';
import { BRAND_NAME, CONTACT } from '../config/siteConfig';

export default function TermsPage() {
  return (
    <article className="wrap legal-page">
      <div className="page-hero">
        <p className="kicker">Legal</p>
        <h1>Terms of Service</h1>
        <p>Last updated: December 2026</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. General use</h2>
          <p>
            By accessing this website, you agree to use it for lawful, informational purposes
            related to exploring residential, commercial, exterior, and virtual interior design
            services offered by {BRAND_NAME}.
          </p>
        </section>

        <section>
          <h2>2. Consultations &amp; discovery calls</h2>
          <p>
            Submitting a project questionnaire does not create a client-designer contract. The
            complimentary 15-minute discovery call is phone-only and does not include site
            measurements or design solutions. In-person initial design consultations ($350, up to 90
            minutes) require payment at booking, and 50% ($175) may be credited toward your design
            fee when you sign a design agreement and submit the initial retainer within 30 days.
          </p>
        </section>

        <section>
          <h2>3. Visual concepts &amp; work in progress</h2>
          <p>
            Work-in-progress images, mood boards, furniture layouts, sketches, and design
            visualizations shown on this site are illustrative concepts and may not represent
            completed, photographed installations.
          </p>
        </section>

        <section>
          <h2>4. Intellectual property</h2>
          <p>
            All original text, design boards, layouts, brand marks, and supplied visuals are the
            property of {BRAND_NAME} unless otherwise credited, and may not be copied, redistributed,
            or used commercially without written permission.
          </p>
        </section>

        <section>
          <h2>5. Questions</h2>
          <p>
            For questions regarding these terms or project agreements, contact {BRAND_NAME} at{' '}
            <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a> ({CONTACT.locationLabel}) or submit
            an inquiry via <Link to="/inquire">the questionnaire</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
