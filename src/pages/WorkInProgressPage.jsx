import { Link } from 'react-router-dom';
import FountainVideo from '../components/FountainVideo';
import ConceptBoardLightbox from '../components/ConceptBoardLightbox';
import { ASSET_BASE } from '../config/siteConfig';

export default function WorkInProgressPage() {
  return (
    <>
      <div className="wrap page-hero">
        <p className="kicker">Work in progress</p>
        <h1>Current living room: from blank canvas to vision.</h1>
        <p>
          A closer look inside a double-height living room currently in development — moving from
          the existing space through mood boards, furniture layouts, sketches and visualization.
        </p>
      </div>

      <section className="section wrap process" aria-label="Living room design stages">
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
      </section>

      <FountainVideo />

      <section className="closing">
        <p className="kicker">Start your project</p>
        <h2>Imagine your own space transformed.</h2>
        <p className="closing-copy">
          Begin with our project questionnaire so we can understand your room, style and goals.
        </p>
        <Link className="button" to="/inquire">
          Complete the questionnaire
        </Link>
      </section>
    </>
  );
}
