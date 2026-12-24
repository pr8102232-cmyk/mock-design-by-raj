import { Link } from 'react-router-dom';
import FountainVideo from '../components/FountainVideo';
import ConceptBoardLightbox from '../components/ConceptBoardLightbox';
import { ASSET_BASE, BRAND_NAME } from '../config/siteConfig';

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={`${ASSET_BASE}/hero-living-room-new.jpeg`}
          alt="Warm neutral living room with sculptural black and brass chandelier, limestone fireplace, curved ivory seating and round dark wood coffee table"
          width="1672"
          height="941"
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1 id="hero-title">
            Spaces that inspire.
            <br />
            Details that define.
          </h1>
          <p>
            Thoughtfully curated residential and commercial design, with timeless elegance and a
            distinctly personal touch.
          </p>
          <div className="hero-actions">
            <Link className="hero-link" to="/inquire">
              Start your project questionnaire
            </Link>
            <Link className="hero-link subtle" to="/work-in-progress">
              See current living room
            </Link>
            <Link className="hero-link mobile-only-inquire" to="/inquire">
              Inquire
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap about-section" id="about" aria-labelledby="about-title">
        <div className="section-intro">
          <h2 id="about-title">A studio guided by proportion, texture and calm.</h2>
          <p>
            {BRAND_NAME} focuses on creating environments that feel layered, livable and quietly
            elevated. Rather than showcasing a full archive online, we share a small glimpse of our
            aesthetic here and begin every project with a conversation.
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

      <section className="selected-work" id="interiors" aria-labelledby="interiors-title">
        <div className="wrap">
          <div className="section-intro">
            <h2 id="interiors-title">
              A glimpse of
              <br />
              our aesthetic.
            </h2>
            <p>
              Just a few curated moments reflecting our love of warm neutrals, sculptural lighting,
              natural stone and tactile finishes.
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
          <div className="detail-strip">
            <div className="detail-strip-copy">
              <h3>The art of detail.</h3>
              <p>
                Patinated brass, dark wood grain, organic vessels and quiet burgundy accents add
                depth without clutter.
              </p>
            </div>
            <div className="detail-grid">
              <figure>
                <img
                  loading="lazy"
                  src={`${ASSET_BASE}/nightstand-detail-new.jpeg`}
                  width="1254"
                  height="1254"
                  alt="Antique brass dome lamp on a dark wood nightstand with glass dish, ceramic vase and burgundy blooms"
                />
                <figcaption>Lighting &amp; texture</figcaption>
              </figure>
              <figure>
                <img
                  loading="lazy"
                  src={`${ASSET_BASE}/coffee-table-detail-new.jpeg`}
                  width="1254"
                  height="1254"
                  alt="Bronze nesting coffee tables styled with a dark sculpted moss bowl, ceramic vessel and linen books beside a fireplace"
                />
                <figcaption>Table styling</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap process" id="process" aria-labelledby="process-title">
        <div className="section-intro centered">
          <p className="kicker">Work in progress</p>
          <h2 id="process-title">
            Current living room:
            <br />
            from blank canvas to vision.
          </h2>
          <p>
            A closer look inside a double-height living room currently in development — moving from
            the existing space through mood boards, furniture layouts, sketches and visualization.
          </p>
        </div>

        <div className="wip-stage">
          <div className="wip-meta">
            <p className="kicker">Stage 01 — Existing space</p>
            <h3>The architectural canvas</h3>
            <p>
              A soaring double-height living room anchored by a linear fireplace, twin arched
              alcoves, expansive black-framed windows and an upper balcony gallery.
            </p>
          </div>
          <figure className="wip-figure">
            <img
              loading="lazy"
              src={`${ASSET_BASE}/living-room-before.jpeg`}
              width="1437"
              height="1095"
              alt="Empty double-height living room with tall textured stone fireplace wall, twin arched alcoves and large black-framed windows"
            />
            <figcaption>Before — current living room shell</figcaption>
          </figure>
        </div>

        <div className="wip-stage wip-board-stage">
          <div className="wip-meta wip-meta-wide">
            <p className="kicker">Stage 02 — Concept, mood board &amp; layout</p>
            <h3>Perspective sketch, palette &amp; furniture plan</h3>
            <p>
              Translating the architecture into a warm, balanced gathering space with custom alcove
              benches, sculptural wall art, organic nesting tables and rich burgundy accents against
              layered neutrals.
            </p>
          </div>
          <ConceptBoardLightbox />
          <ul className="wip-highlights">
            <li>Double-height living room with statement cascading chandelier</li>
            <li>Textured stone fireplace wall framed by custom-styled arched alcoves</li>
            <li>Two facing sofas &amp; two curved lounge chairs for balanced conversation</li>
            <li>Organic bronze nesting coffee tables &amp; layered neutral textiles</li>
          </ul>
        </div>

        <div className="wip-stage wip-reverse">
          <div className="wip-meta">
            <p className="kicker">Stage 03 — Visualization</p>
            <h3>Bringing the concept into view</h3>
            <p>
              A working design visualization illustrating how scale, lighting, seating proportions
              and accent tones come together in the finished room before procurement begins.
            </p>
          </div>
          <figure className="wip-figure">
            <img
              loading="lazy"
              src={`${ASSET_BASE}/living-room-visualization.webp`}
              width="1437"
              height="1094"
              alt="Double-height living room design visualization with arched alcoves, stone fireplace wall, burgundy benches, bronze nesting tables and cascading chandelier"
            />
            <figcaption>Working design visualization (not a completed photograph)</figcaption>
          </figure>
        </div>

        <p className="wip-note">
          Additional sketches, furniture layouts and mood boards for this project will be added as
          the living room progresses.
        </p>

        <div className="section-cta-row">
          <Link className="button outline" to="/work-in-progress">
            Open dedicated Work in Progress page
          </Link>
        </div>
      </section>

      <FountainVideo />

      <section className="virtual-design" id="virtual-design" aria-labelledby="virtual-title">
        <div className="wrap virtual-inner">
          <div className="virtual-header">
            <div className="virtual-intro">
              <h2 id="virtual-title">Virtual Interior Design</h2>
              <p className="virtual-tagline">Expertly designed. Effortlessly yours.</p>
              <p className="virtual-description">
                Experience personalized interior design from the comfort of your home. Our virtual
                design services offer thoughtfully curated spaces with direct shopping links to the
                exact pieces featured in your design, at an exceptional value.
              </p>
            </div>
            <figure className="virtual-media">
              <img
                loading="lazy"
                src={`${ASSET_BASE}/virtual-design-dining.jpg`}
                width="1019"
                height="1024"
                alt="Dining room with dark wood table, taupe velvet chairs, ornate pierced bronze chandelier and burgundy floral centerpiece"
              />
            </figure>
          </div>
          <h3 className="virtual-steps-title">Four Simple Steps</h3>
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

      <section className="closing" id="contact" aria-labelledby="closing-title">
        <p className="kicker">Project Questionnaire</p>
        <h2 id="closing-title">
          Your space. Your story.
          <br />
          Our vision.
        </h2>
        <p className="closing-copy">
          Ready to talk about your room, renovation or virtual design project? Tell us about your
          vision, timeline and goals to get started.
        </p>
        <Link className="button" to="/inquire">
          Begin your design journey
        </Link>
      </section>
    </>
  );
}
