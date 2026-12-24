import { Link } from 'react-router-dom';
import { ASSET_BASE } from '../config/siteConfig';

export default function VirtualDesignPage() {
  return (
    <section className="virtual-design" aria-labelledby="virtual-title">
      <div className="wrap virtual-inner">
        <div className="virtual-header">
          <div className="virtual-intro">
            <p className="kicker">Virtual service</p>
            <h1 id="virtual-title">Virtual Interior Design</h1>
            <p className="virtual-tagline">Expertly designed. Effortlessly yours.</p>
            <p className="virtual-description">
              Experience personalized interior design from the comfort of your home. Our virtual
              design services offer thoughtfully curated spaces with direct shopping links to the
              exact pieces featured in your design, at an exceptional value.
            </p>
          </div>
          <figure className="virtual-media">
            <img
              src={`${ASSET_BASE}/virtual-design-dining.jpg`}
              width="1019"
              height="1024"
              alt="Dining room with dark wood table, taupe velvet chairs, ornate pierced bronze chandelier and burgundy floral centerpiece"
            />
          </figure>
        </div>

        <h2 className="virtual-steps-title">Four Simple Steps</h2>
        <ol className="virtual-steps">
          <li>
            <h4>
              <span>01 —</span>Share Your Inspiration
            </h4>
            <p>Send us inspiration images that reflect your personal style and vision.</p>
          </li>
          <li>
            <h4>
              <span>02 —</span>Share Your Space
            </h4>
            <p>Provide photographs and measurements of the room you would like to transform.</p>
          </li>
          <li>
            <h4>
              <span>03 —</span>Discover Your Designs
            </h4>
            <p>
              Receive two personalized design concepts thoughtfully tailored to your space, style
              and budget.
            </p>
          </li>
          <li>
            <h4>
              <span>04 —</span>Bring Your Design to Life
            </h4>
            <p>
              Once your design is approved, receive direct purchasing links to every selected
              piece, allowing you to bring your space together at your own pace.
            </p>
          </li>
        </ol>
        <div className="virtual-cta">
          <p>Beautiful spaces. Simplified design. Exceptional value.</p>
          <Link className="button" to="/inquire?service=virtual">
            GET STARTED
          </Link>
        </div>
      </div>
    </section>
  );
}
