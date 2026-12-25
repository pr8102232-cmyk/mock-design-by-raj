import { ASSET_BASE } from '../config/siteConfig';

export default function FountainVideo() {
  return (
    <section className="motion" aria-labelledby="motion-title">
      <div className="wrap motion-inner">
        <div className="motion-copy">
          <p className="kicker">Atmosphere</p>
          <h2 id="motion-title">Water, stone and light.</h2>
          <p>
            A bronze fountain, warm concealed lighting, pale marble and an olive branch come
            together in a quiet architectural moment.
          </p>
        </div>
        <figure className="motion-frame">
          <img
            src={`${ASSET_BASE}/fountain-still.png`}
            width="988"
            height="1024"
            alt="Bronze dome fountain with water spilling over a stone basin, set on a marble ledge beside an olive branch under warm concealed lighting"
          />
        </figure>
      </div>
    </section>
  );
}
