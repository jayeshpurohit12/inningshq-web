import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ScoreboardPreview } from '../../components/scoreboard-preview';
import { ScrollShowcase } from '../../components/scroll-showcase';
import { BUSINESS } from '../../data/business';
import { CORE_FEATURES, TICKER_ITEMS, WORKFLOW_STEPS } from '../../data/content';
import { useIsDesktopMotion, useTilt3D } from '../../hooks/useDesktop3D';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import './home.css';

export default function HomePage() {
  useDocumentMeta({
    title: 'INNINGS HQ — Cricket Tournament, Live Scoring & Broadcast App for India',
    description:
      'INNINGS HQ helps local cricket clubs and tournament organizers across India manage teams, score matches ball by ball, track points tables and NRR, and stream live to YouTube.',
    canonicalPath: '/',
  });

  const isDesktop3D = useIsDesktopMotion();
  const heroStageRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);

  useTilt3D(heroStageRef, isDesktop3D, 7);

  // Subtle GPU-only hero scroll parallax on desktop
  useEffect(() => {
    const visual = heroVisualRef.current;
    if (!visual || !isDesktop3D) {
      if (visual) visual.style.transform = '';
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 700);
      const t = y / 700;
      visual.style.transform =
        `translate3d(0, ${(t * -38).toFixed(1)}px, 0) ` +
        `rotateX(${(t * 7).toFixed(2)}deg) scale(${(1 - t * 0.05).toFixed(3)})`;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
    };
  }, [isDesktop3D]);

  return (
    <>
      {/* Stadium 3D Hero */}
      <section className="hero">
        <div className="hero__backdrop" aria-hidden="true">
          <div className="hero__floodlight hero__floodlight--left" />
          <div className="hero__floodlight hero__floodlight--right" />
          <div className="hero__pitch-lines" />
        </div>

        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="hero__dot" aria-hidden="true" />
              <strong>{BUSINESS.legalName}</strong> · Ratlam, Madhya Pradesh, India
            </p>
            <h1 className="hero__title">
              Run local cricket like a <span className="hero__accent">live broadcast.</span>
            </h1>
            <p className="hero__lead">
              Ball-by-ball scoring, automated NRR standings, and direct YouTube Live
              broadcasting — engineered for Indian clubs, grounds, and weekend cups.
            </p>
            <div className="hero__actions">
              <a href="#showcase" className="btn btn-lime">
                Explore the app <ArrowRight size={16} strokeWidth={2.4} />
              </a>
              <Link to="/contact" className="btn btn-outline-light">
                Contact {BUSINESS.legalName}
              </Link>
            </div>
            <p className="hero__meta tabular">
              Built by {BUSINESS.legalName} · Udyam {BUSINESS.udyamNumber} · Android &amp; iOS
            </p>
          </div>

          <div
            ref={heroVisualRef}
            className={`hero__visual${isDesktop3D ? ' is-3d' : ''}`}
          >
            <div ref={heroStageRef} className="hero-stage">
              {isDesktop3D && (
                <div className="hero-stage__phone" aria-hidden="true">
                  <img
                    src="/assets/screens/01-live-scoring.webp"
                    alt=""
                    width={720}
                    height={1564}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              )}
              <div className="hero-stage__board">
                <ScoreboardPreview />
              </div>
              {isDesktop3D && (
                <div className="hero-stage__chip" aria-hidden="true">
                  <span className="chip-dot" />
                  LIVE · RTMPS 1080p
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Broadcast Ticker */}
      <div className="ticker" aria-label="Platform capabilities">
        <div className="ticker__track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="ticker__item">
              <span className="ticker__sep" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Showstopper: Desktop 3D Sticky Scroll Deck / Mobile Horizontal Snap */}
      <ScrollShowcase />

      {/* Core features (clean editorial rhythm) */}
      <section id="features" className="features">
        <div className="container">
          <header className="section-head">
            <p className="section-kicker">What {BUSINESS.brandName} does</p>
            <h2 className="section-title">
              Built around match day, not cluttered dashboards.
            </h2>
            <p className="section-lead">
              High-contrast typography for bright afternoon sun, instant WebSocket updates,
              and broadcast-grade overlays straight from your phone.
            </p>
          </header>

          <div className="feature-rows">
            {CORE_FEATURES.map((item) => (
              <article key={item.id} className="feature-row">
                <div className="feature-row__meta">
                  <span className="feature-row__eyebrow tabular">{item.eyebrow}</span>
                  <h3 className="feature-row__title">{item.title}</h3>
                </div>
                <div className="feature-row__body">
                  <p className="feature-row__desc">{item.description}</p>
                  <ul className="feature-row__list">
                    {item.points.map((point) => (
                      <li key={point}>
                        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="workflow">
        <div className="container">
          <header className="section-head">
            <p className="section-kicker">How it works</p>
            <h2 className="section-title">From squad list to first ball in minutes.</h2>
          </header>

          <ol className="workflow__grid">
            {WORKFLOW_STEPS.map((item) => (
              <li key={item.step} className="workflow__item">
                <span className="workflow__num tabular">STEP 0{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Official Business Information (Meta + Google + Users) */}
      <section className="company">
        <div className="container company__grid">
          <div className="company__intro">
            <p className="section-kicker">Official Business Information</p>
            <h2 className="section-title">About {BUSINESS.legalName}</h2>
            <p className="company__desc">
              <strong>{BUSINESS.legalName}</strong> is an independent Indian software
              enterprise registered under MSME (Udyam) as a sole proprietorship, building
              cricket scoring, tournament management, and live broadcast tools for
              community and club cricket across India.
            </p>
            <div className="company__links">
              <Link to="/privacy" className="btn btn-primary">
                <ShieldCheck size={16} strokeWidth={2.2} />
                Read Privacy Policy
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact &amp; Support
              </Link>
            </div>
          </div>

          <dl className="company__card">
            <div className="company__row">
              <dt>Legal Business Name</dt>
              <dd>{BUSINESS.legalName}</dd>
            </div>
            <div className="company__row">
              <dt>Proprietor &amp; Structure</dt>
              <dd>
                {BUSINESS.proprietor} ({BUSINESS.entityType})
              </dd>
            </div>
            <div className="company__row">
              <dt>Udyam Registration No.</dt>
              <dd className="tabular">{BUSINESS.udyamNumber}</dd>
            </div>
            <div className="company__row">
              <dt>
                <MapPin size={14} aria-hidden="true" /> Registered Address
              </dt>
              <dd>{BUSINESS.fullAddress}</dd>
            </div>
            <div className="company__row">
              <dt>
                <Phone size={14} aria-hidden="true" /> Phone
              </dt>
              <dd>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </dd>
            </div>
            <div className="company__row">
              <dt>
                <Mail size={14} aria-hidden="true" /> Email
              </dt>
              <dd>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
