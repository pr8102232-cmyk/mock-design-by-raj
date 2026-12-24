import { useEffect, useRef } from 'react';
import { ASSET_BASE } from '../config/siteConfig';

export default function FountainVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.muted = true;
          el.play().catch(() => {});
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="motion" aria-labelledby="motion-title">
      <div className="wrap motion-inner">
        <div className="motion-copy">
          <p className="kicker">Atmosphere</p>
          <h2 id="motion-title">Design in motion.</h2>
          <p>
            Architecture, warm concealed lighting, natural stone and gentle water movement come
            together to create an experience beyond the visual.
          </p>
        </div>
        <div className="video-frame">
          <video
            ref={videoRef}
            id="fountain-video"
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Water flowing over a bronze dome fountain in a softly backlit alcove beside a staircase"
          >
            <source src={`${ASSET_BASE}/fountain-new.mp4`} type="video/mp4" />
            Your browser cannot play this video.{' '}
            <a href={`${ASSET_BASE}/fountain-new.mp4`}>Download the fountain video.</a>
          </video>
        </div>
      </div>
    </section>
  );
}
