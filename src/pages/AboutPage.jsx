import { Link } from 'react-router-dom';
import AboutSection from '../components/AboutSection';

export default function AboutPage() {
  return (
    <>
      <AboutSection headingAs="h1" />

      <section className="closing">
        <p className="kicker">Next step</p>
        <h2>Ready to create your space?</h2>
        <p className="closing-copy">
          Begin with our short project questionnaire so we can learn about your vision, timeline and
          goals.
        </p>
        <Link className="button" to="/inquire">
          Begin your design journey
        </Link>
      </section>
    </>
  );
}
