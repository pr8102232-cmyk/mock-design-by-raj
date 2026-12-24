import { Link } from 'react-router-dom';
import { BRAND_NAME, CONTACT } from '../config/siteConfig';

export default function PrivacyPolicyPage() {
  return (
    <article className="wrap legal-page">
      <div className="page-hero">
        <p className="kicker">Legal</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2026</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. Information we collect</h2>
          <p>
            When you complete the {BRAND_NAME} project questionnaire or contact us by phone, you
            may provide personal details such as your name, email address, phone number, project
            location, design preferences, budget range, and inspiration links.
          </p>
        </section>

        <section>
          <h2>2. How we use your information</h2>
          <p>
            We use the information you voluntarily share solely to evaluate project fit, respond to
            your inquiry, prepare for discovery calls or consultations, and deliver requested design
            services. We do not sell or rent your personal information to third parties.
          </p>
        </section>

        <section>
          <h2>3. Preview &amp; form submission</h2>
          <p>
            When this website is viewed in preview mode, questionnaire submissions are not
            transmitted or stored on any server. Once the production submission endpoint is enabled,
            data will be processed securely in accordance with applicable privacy standards.
          </p>
        </section>

        <section>
          <h2>4. Third-party links</h2>
          <p>
            Our website may include links to external sites (such as Google Maps, inspiration
            boards, or partner credit links). We are not responsible for the privacy practices of
            external websites.
          </p>
        </section>

        <section>
          <h2>5. Contact us</h2>
          <p>
            If you have questions about how your information is handled or would like to request
            correction or deletion of inquiry records, please call us at{' '}
            <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a> or visit our{' '}
            <Link to="/inquire">project inquiry page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
