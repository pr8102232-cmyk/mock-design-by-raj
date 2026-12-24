import { Link } from 'react-router-dom';
import { ASSET_BASE, BRAND_NAME } from '../config/siteConfig';

export default function StudioPage() {
  return (
    <>
      <div className="wrap page-hero">
        <p className="kicker">The studio</p>
        <h1>A studio guided by proportion, texture and calm.</h1>
        <p>
          {BRAND_NAME} focuses on creating residential and commercial environments that feel
          layered, livable and quietly elevated. Rather than publishing a full portfolio archive
          online, we share a small glimpse of our aesthetic and begin every project with a
          personal conversation.
        </p>
      </div>

      <section className="section wrap about-section" aria-labelledby="services-title">
        <div className="section-intro">
          <h2 id="services-title">Services &amp; scope.</h2>
          <p>
            Whether shaping a single room, guiding a renovation from the ground up, or working
            together virtually, each project is tailored to your lifestyle and architecture.
          </p>
        </div>
        <div className="services-grid">
          <article className="service-item">
            <p className="service-num">01</p>
            <h3>Full-Service Interior Design</h3>
            <p>
              From initial space planning and material palettes through furnishings, custom millwork
              and final styling — managed with clarity from concept to completion.
            </p>
          </article>
          <article className="service-item">
            <p className="service-num">02</p>
            <h3>Renovations &amp; New Builds</h3>
            <p>
              Collaborative guidance on architectural finishes, lighting plans, fireplaces, cabinetry
              and spatial flow alongside your builder or contractor.
            </p>
          </article>
          <article className="service-item">
            <p className="service-num">03</p>
            <h3>Furnishings, Lighting &amp; Styling</h3>
            <p>
              Curated furniture layouts, sculptural lighting, textiles and finishing details that
              bring cohesion and warmth to existing spaces.
            </p>
          </article>
          <article className="service-item">
            <p className="service-num">04</p>
            <h3>Exterior &amp; Commercial Spaces</h3>
            <p>
              Cohesive outdoor living areas and refined commercial interiors designed to reflect your
              brand or home architecture seamlessly.
            </p>
          </article>
        </div>
        <div className="philosophy-strip">
          <div>
            <h3>How we begin</h3>
            <p>
              Every project starts with our <strong>project questionnaire</strong>, followed by a
              complimentary 15-minute phone discovery call or an in-person initial design
              consultation ($350, up to 90 minutes, with 50% credited toward your design fee when
              engaged within 30 days).
            </p>
          </div>
          <Link className="button outline" to="/inquire">
            Complete the questionnaire
          </Link>
        </div>
      </section>

      <section className="selected-work" aria-labelledby="aesthetic-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="aesthetic-title">
              A glimpse of
              <br />
              our aesthetic.
            </h2>
            <p>
              Selected moments reflecting our love of warm neutrals, sculptural lighting, natural
              stone and tactile finishes.
            </p>
          </div>
          <div className="interior-grid interior-grid-featured">
            <figure>
              <img
                loading="lazy"
                src={`${ASSET_BASE}/kitchen-new.jpeg`}
                width="1206"
                height="1213"
                alt="Arched kitchen with plaster range hood, veined marble backsplash, dark wood island, ivory boucle stools and sculptural black and brass pendants"
              />
              <figcaption>Kitchen</figcaption>
            </figure>
            <figure>
              <img
                loading="lazy"
                src={`${ASSET_BASE}/bedroom-new.jpeg`}
                width="1536"
                height="1024"
                alt="Moody neutral bedroom with channel-tufted ivory bed, crystal chandelier, dark nightstands, brass dome lamps and arched mirrors"
              />
              <figcaption>Bedroom</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="closing">
        <p className="kicker">Next step</p>
        <h2>Ready to start a conversation?</h2>
        <p className="closing-copy">
          Share your space, inspiration and goals through our short project questionnaire.
        </p>
        <Link className="button" to="/inquire">
          Begin your design journey
        </Link>
      </section>
    </>
  );
}
