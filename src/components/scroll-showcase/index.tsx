import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { SHOWCASE_SLIDES } from '../../data/content';
import { useIsDesktopMotion } from '../../hooks/useDesktop3D';
import './scroll-showcase.css';

const LAST_INDEX = SHOWCASE_SLIDES.length - 1;

export function ScrollShowcase() {
  const isDesktop3D = useIsDesktopMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isDesktop3D) return;

    let rafId = 0;
    let currentIdx = -1;

    const applyTransforms = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      const floatIdx = raw * LAST_INDEX;

      const nearest = Math.round(floatIdx);
      if (nearest !== currentIdx) {
        currentIdx = nearest;
        setActiveIndex(nearest);
      }

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const delta = i - floatIdx;
        const abs = Math.abs(delta);
        const clamped = Math.max(-2.6, Math.min(2.6, delta));

        const tx = clamped * 235;
        const tz = -abs * 210 + (abs < 0.5 ? 70 * (1 - abs * 2) : 0);
        const ry = clamped * -24;
        const rx = abs * 3.5;
        const scale = Math.max(0.68, 1 - abs * 0.14);
        const opacity = abs > 2.35 ? 0 : Math.max(0.22, 1 - abs * 0.36);

        card.style.transform =
          `translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) ` +
          `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) ` +
          `scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(20 - Math.round(abs * 4));
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(applyTransforms);
    };

    applyTransforms();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [isDesktop3D]);

  const jumpToSlide = (idx: number) => {
    setActiveIndex(idx);
    const track = trackRef.current;
    if (!track || !isDesktop3D) return;
    const rect = track.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    window.scrollTo({
      top: trackTop + (idx / LAST_INDEX) * scrollable,
      behavior: 'smooth',
    });
  };

  const active = SHOWCASE_SLIDES[activeIndex];

  if (!isDesktop3D) {
    return (
      <section id="showcase" className="showcase-mobile">
        <div className="container">
          <header className="section-head">
            <p className="section-kicker">Inside the app</p>
            <h2 className="section-title">Every match-day screen, built for speed.</h2>
            <p className="section-lead">
              Swipe through real screens from INNINGS HQ — live scoring, YouTube
              broadcasting, points tables, and player leaderboards.
            </p>
          </header>
        </div>

        <div className="showcase-mobile__rail" aria-label="App screenshots">
          {SHOWCASE_SLIDES.map((slide) => (
            <article key={slide.id} className="showcase-mobile__card">
              <div className="showcase-mobile__frame">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={720}
                  height={1564}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="showcase-mobile__copy">
                <span className="showcase-mobile__tag tabular">
                  {slide.step} · {slide.tag}
                </span>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="showcase"
      ref={trackRef}
      className="showcase-3d"
      aria-label="Interactive 3D app showcase"
    >
      <div className="showcase-3d__sticky">
        <div className="showcase-3d__glow" aria-hidden="true" />
        <div className="container showcase-3d__inner">
          <div className="showcase-3d__copy">
            <p className="showcase-3d__kicker">
              <span className="tabular">
                {active.step} / 0{SHOWCASE_SLIDES.length}
              </span>
              {active.tag}
            </p>
            <h2 key={active.id} className="showcase-3d__title">
              {active.title}
            </h2>
            <p className="showcase-3d__desc">{active.description}</p>

            <ul className="showcase-3d__bullets">
              {active.bullets.map((bullet) => (
                <li key={bullet}>
                  <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="showcase-3d__pills" role="tablist" aria-label="Choose screen">
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`showcase-3d__pill${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => jumpToSlide(idx)}
                >
                  <span className="tabular">{slide.step}</span>
                  {slide.tag}
                </button>
              ))}
            </div>

            <p className="showcase-3d__hint">Scroll to explore in 3D</p>
          </div>

          <div className="showcase-3d__stage">
            <div className="showcase-3d__perspective">
              {SHOWCASE_SLIDES.map((slide, idx) => (
                <figure
                  key={slide.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`showcase-3d__card${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => jumpToSlide(idx)}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    width={720}
                    height={1564}
                    loading={idx <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
