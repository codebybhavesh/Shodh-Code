import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBarChart2,
  FiCheckCircle,
  FiTrendingUp,
  FiTarget,
  FiZap,
  FiMenu,
  FiX,
  FiArrowRight,
  FiCode,
  FiLayers,
  FiCalendar,
  FiStar,
  FiCpu,
} from 'react-icons/fi';
import './LandingPage.css';

/* ─── Tiny hook: reveal on scroll ──────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Static mock dashboard preview ────────────────────────────────────────── */
const HeroVisual = () => {
  const bars = [3, 5, 2, 7, 4, 8, 6];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  return (
    <div className="hero-visual" aria-hidden="true">
      {/* Window chrome */}
      <div className="hv-chrome">
        <span className="hv-dot hv-dot--red" />
        <span className="hv-dot hv-dot--yellow" />
        <span className="hv-dot hv-dot--green" />
        <span className="hv-chrome-title">ShodhCode · Dashboard</span>
      </div>

      {/* Stat pills */}
      <div className="hv-stats">
        <div className="hv-stat">
          <span className="hv-stat-val">142</span>
          <span className="hv-stat-lbl">Solved</span>
        </div>
        <div className="hv-stat hv-stat--accent">
          <span className="hv-stat-val">🔥 12</span>
          <span className="hv-stat-lbl">Day Streak</span>
        </div>
        <div className="hv-stat">
          <span className="hv-stat-val">38</span>
          <span className="hv-stat-lbl">This Month</span>
        </div>
      </div>

      {/* Mini bar chart */}
      <div className="hv-chart">
        <p className="hv-chart-title">Weekly Activity</p>
        <div className="hv-bars">
          {bars.map((h, i) => (
            <div key={i} className="hv-bar-col">
              <div
                className="hv-bar"
                style={{ '--h': `${h * 10}%`, '--delay': `${i * 80}ms` }}
              />
              <span className="hv-bar-label">{days[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent problems */}
      <div className="hv-problems">
        {[
          { t: 'Two Sum', d: 'Easy', p: 'LeetCode' },
          { t: 'Number of Islands', d: 'Medium', p: 'LeetCode' },
          { t: 'Binary Search', d: 'Easy', p: 'Codeforces' },
        ].map((pr, i) => (
          <div key={i} className="hv-problem-row">
            <FiCheckCircle className="hv-check" />
            <span className="hv-pr-title">{pr.t}</span>
            <span className={`hv-badge hv-badge--${pr.d.toLowerCase()}`}>{pr.d}</span>
          </div>
        ))}
      </div>

      {/* Glow */}
      <div className="hv-glow" />
    </div>
  );
};

/* ─── Features data ─────────────────────────────────────────────────────────── */
const FEATURES = [
  {
    Icon: FiBarChart2,
    title: 'Visual Analytics',
    desc: 'Understand your growth through weekly activity charts and difficulty distribution graphs — see the big picture at a glance.',
    color: 'blue',
  },
  {
    Icon: FiCheckCircle,
    title: 'Progress Tracking',
    desc: 'Log every problem you solve. Monitor your total count, recent activity, and how you perform across Easy, Medium, and Hard.',
    color: 'green',
  },
  {
    Icon: FiTrendingUp,
    title: 'Smart Recommendations',
    desc: 'Get personalized problem suggestions based on your solving history. Always know what to practice next.',
    color: 'orange',
  },
  {
    Icon: FiTarget,
    title: 'Goal Setting',
    desc: 'Define weekly and monthly coding goals. Keep yourself accountable and watch your consistency build over time.',
    color: 'pink',
  },
  {
    Icon: FiLayers,
    title: 'Problem Library',
    desc: 'Browse, filter, and search your saved problems by platform, difficulty, and topic tags — all in one organized place.',
    color: 'purple',
  },
  {
    Icon: FiCalendar,
    title: 'Consistency Streaks',
    desc: 'Build momentum by tracking your active days. Consistent daily practice compounds into real, lasting improvement.',
    color: 'teal',
  },
];

/* ─── Steps data ─────────────────────────────────────────────────────────────── */
const STEPS = [
  {
    num: '01',
    Icon: FiZap,
    title: 'Get Started',
    desc: 'Create your account and log in to ShodhCode in seconds. No setup required.',
  },
  {
    num: '02',
    Icon: FiCode,
    title: 'Track Your Journey',
    desc: 'Record every problem you solve. Add tags, difficulty, and platform to build your personal coding history.',
  },
  {
    num: '03',
    Icon: FiCpu,
    title: 'Improve Every Day',
    desc: 'Review your analytics, follow recommendations, and watch your skills compound over weeks and months.',
  },
];

/* ─── Main LandingPage component ─────────────────────────────────────────────── */
const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Reveal refs */
  const [featRef, featVisible] = useReveal();
  const [stepsRef, stepsVisible] = useReveal();
  const [motivRef, motivVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();

  /* Scroll → sticky navbar shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Prevent body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const goLogin = () => { setMobileOpen(false); navigate('/login'); };

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="lp">

      {/* ── NAV ──────────────────────────────────────────────────────────── */}
      <header className={`lp-nav ${scrolled ? 'lp-nav--scrolled' : ''}`}>
        <div className="lp-nav-inner">
          {/* Logo */}
          <button className="lp-logo" onClick={() => scrollTo('hero')} aria-label="ShodhCode home">
            <span className="lp-logo-icon">⚡</span>
            <span className="lp-logo-text">ShodhCode</span>
          </button>

          {/* Desktop links */}
          <nav className="lp-nav-links" aria-label="Primary navigation">
            {[
              { label: 'Home',        id: 'hero' },
              { label: 'Features',   id: 'features' },
              { label: 'How It Works', id: 'how-it-works' },
              { label: 'About',      id: 'about' },
            ].map(({ label, id }) => (
              <button key={id} className="lp-nav-link" onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button className="lp-btn lp-btn--primary lp-nav-cta" onClick={goLogin}>
            Login
          </button>

          {/* Mobile hamburger */}
          <button
            className="lp-hamburger"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <nav className="lp-mobile-drawer" aria-label="Mobile navigation">
            {[
              { label: 'Home',          id: 'hero' },
              { label: 'Features',     id: 'features' },
              { label: 'How It Works', id: 'how-it-works' },
              { label: 'About',        id: 'about' },
            ].map(({ label, id }) => (
              <button key={id} className="lp-mobile-link" onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
            <button className="lp-btn lp-btn--primary lp-mobile-cta" onClick={goLogin}>
              Login
            </button>
          </nav>
        )}
      </header>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section id="hero" className="lp-hero">
        <div className="lp-hero-bg" aria-hidden="true">
          <div className="lp-hero-orb lp-hero-orb--1" />
          <div className="lp-hero-orb lp-hero-orb--2" />
          <div className="lp-hero-grid" />
        </div>

        <div className="lp-container lp-hero-inner">
          <div className="lp-hero-text">
            <div className="lp-hero-badge">
              <FiStar size={13} />
              <span>Built for developers who show up</span>
            </div>

            <h1 className="lp-hero-headline">
              Your Coding Journey,<br />
              <span className="lp-hero-accent">All in One Place.</span>
            </h1>

            <p className="lp-hero-desc">
              Practice consistently, track your progress, and turn small coding
              wins into lasting skills. ShodhCode helps you stay focused on
              becoming a better developer — one problem at a time.
            </p>

            <div className="lp-hero-actions">
              <button className="lp-btn lp-btn--primary lp-btn--lg" onClick={goLogin}>
                Get Started <FiArrowRight />
              </button>
              <button
                className="lp-btn lp-btn--ghost lp-btn--lg"
                onClick={() => scrollTo('features')}
              >
                Explore Features
              </button>
            </div>

            <div className="lp-hero-social-proof">
              <div className="lp-avatars" aria-hidden="true">
                {['A', 'B', 'R', 'S', 'V'].map(l => (
                  <div key={l} className="lp-avatar">{l}</div>
                ))}
              </div>
              <p>Join developers building consistent coding habits</p>
            </div>
          </div>

          <div className="lp-hero-visual-wrap">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="features" className="lp-section lp-features">
        <div className="lp-container">
          <div
            ref={featRef}
            className={`lp-section-header lp-reveal ${featVisible ? 'lp-reveal--in' : ''}`}
          >
            <p className="lp-section-label">Features</p>
            <h2 className="lp-section-title">Everything you need to grow as a developer</h2>
            <p className="lp-section-subtitle">
              ShodhCode brings together all the tools you need to track, analyze,
              and accelerate your problem-solving journey.
            </p>
          </div>

          <div className="lp-features-grid">
            {FEATURES.map(({ Icon, title, desc, color }, i) => (
              <div
                key={title}
                className={`lp-feature-card lp-reveal ${featVisible ? 'lp-reveal--in' : ''}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`lp-feature-icon lp-feature-icon--${color}`}>
                  <Icon size={22} />
                </div>
                <h3 className="lp-feature-title">{title}</h3>
                <p className="lp-feature-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section id="how-it-works" className="lp-section lp-steps-section">
        <div className="lp-container">
          <div
            ref={stepsRef}
            className={`lp-section-header lp-reveal ${stepsVisible ? 'lp-reveal--in' : ''}`}
          >
            <p className="lp-section-label">How It Works</p>
            <h2 className="lp-section-title">Simple. Focused. Effective.</h2>
            <p className="lp-section-subtitle">
              Getting started takes under a minute. Building a habit takes consistency —
              and ShodhCode makes that easy.
            </p>
          </div>

          <div className="lp-steps">
            {STEPS.map(({ num, Icon, title, desc }, i) => (
              <React.Fragment key={title}>
                <div
                  className={`lp-step lp-reveal ${stepsVisible ? 'lp-reveal--in' : ''}`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  <div className="lp-step-num-wrap">
                    <span className="lp-step-num">{num}</span>
                  </div>
                  <div className="lp-step-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="lp-step-title">{title}</h3>
                  <p className="lp-step-desc">{desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="lp-step-connector" aria-hidden="true">
                    <div className="lp-step-line" />
                    <FiArrowRight className="lp-step-arrow" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOTIVATION / ABOUT ───────────────────────────────────────────── */}
      <section id="about" className="lp-section lp-motivation">
        <div className="lp-motiv-bg" aria-hidden="true" />
        <div className="lp-container">
          <div
            ref={motivRef}
            className={`lp-motiv-inner lp-reveal ${motivVisible ? 'lp-reveal--in' : ''}`}
          >
            <div className="lp-motiv-quote-mark" aria-hidden="true">"</div>
            <blockquote className="lp-motiv-quote">
              Every expert was once a beginner.
            </blockquote>
            <p className="lp-motiv-body">
              Your progress doesn't come from solving every problem perfectly.
              It comes from showing up, learning from mistakes, and trying again.
              ShodhCode is here to help you track that journey — every single day.
            </p>
            <div className="lp-motiv-chips">
              <span className="lp-chip">🧠 Keep learning</span>
              <span className="lp-chip">🔁 Stay consistent</span>
              <span className="lp-chip">📈 Grow every day</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────────────────── */}
      <section className="lp-section lp-cta-section">
        <div className="lp-cta-bg" aria-hidden="true">
          <div className="lp-cta-orb" />
        </div>
        <div className="lp-container">
          <div
            ref={ctaRef}
            className={`lp-cta-inner lp-reveal ${ctaVisible ? 'lp-reveal--in' : ''}`}
          >
            <h2 className="lp-cta-title">
              Ready to Level Up<br />Your Coding Journey?
            </h2>
            <p className="lp-cta-desc">
              Start building consistency. Track your growth.
              Become the developer you want to be.
            </p>
            <button
              className="lp-btn lp-btn--primary lp-btn--xl"
              onClick={goLogin}
            >
              Start Your Journey <FiArrowRight />
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <div className="lp-footer-brand">
            <span className="lp-logo-icon">⚡</span>
            <span className="lp-logo-text">ShodhCode</span>
            <p className="lp-footer-tagline">
              Track, analyze, and improve your coding journey — one problem at a time.
            </p>
          </div>

          <div className="lp-footer-links">
            <p className="lp-footer-links-title">Navigate</p>
            <button className="lp-footer-link" onClick={() => scrollTo('hero')}>Home</button>
            <button className="lp-footer-link" onClick={() => scrollTo('features')}>Features</button>
            <button className="lp-footer-link" onClick={() => scrollTo('how-it-works')}>How It Works</button>
            <button className="lp-footer-link" onClick={() => scrollTo('about')}>About</button>
            <button className="lp-footer-link" onClick={goLogin}>Login</button>
          </div>
        </div>

        <div className="lp-footer-bottom">
          <p>© {new Date().getFullYear()} ShodhCode. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
