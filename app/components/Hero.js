"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const counterRef = useRef(null);

  useEffect(() => {
    /* Animate the impact counter */
    const target = 2847563;
    const duration = 2500;
    const start = performance.now();
    const el = counterRef.current;
    if (!el) return;

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      /* ease-out cubic */
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(animate);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-effects">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <div className="hero-glow hero-glow-3" />
        <div className="dot-pattern" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge">
          <span className="badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            Sustainable Decision Intelligence
          </span>
        </div>

        <h1 className="hero-title" id="hero-title">
          Every choice has a{" "}
          <span className="gradient-text">footprint</span>
          <br />
          Make yours count.
        </h1>

        <p className="hero-subtitle" id="hero-subtitle">
          EcoSense gives you real-time, context-aware insights at the moment of
          decision — so you can balance convenience and sustainability without
          the guesswork.
        </p>

        <div className="hero-actions">
          <Link href="/analyze" className="btn btn-primary btn-lg" id="hero-cta">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v18M3 12h18" />
            </svg>
            Analyze a Decision
          </Link>
          <Link href="#how-it-works" className="btn btn-secondary btn-lg" id="hero-learn-more">
            How It Works
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Link>
        </div>

        <div className="hero-stats">
          <div className="hero-stat" id="hero-stat-decisions">
            <span className="hero-stat-value" ref={counterRef}>0</span>
            <span className="hero-stat-label">Decisions analyzed</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat" id="hero-stat-co2">
            <span className="hero-stat-value">
              <span className="gradient-text">14.2T</span>
            </span>
            <span className="hero-stat-label">kg CO₂ saved</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat" id="hero-stat-users">
            <span className="hero-stat-value">52K+</span>
            <span className="hero-stat-label">Users worldwide</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: calc(var(--nav-height) + var(--space-2xl)) 0 var(--space-4xl);
        }

        .hero-bg-effects {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          animation: float 8s ease-in-out infinite;
        }

        .hero-glow-1 {
          width: 500px;
          height: 500px;
          background: rgba(34, 197, 94, 0.08);
          top: -100px;
          left: 10%;
          animation-delay: 0s;
        }

        .hero-glow-2 {
          width: 400px;
          height: 400px;
          background: rgba(6, 182, 212, 0.06);
          top: 20%;
          right: 5%;
          animation-delay: -3s;
        }

        .hero-glow-3 {
          width: 300px;
          height: 300px;
          background: rgba(139, 92, 246, 0.05);
          bottom: 10%;
          left: 30%;
          animation-delay: -5s;
        }

        .hero-content {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-xl);
          animation: fadeInUp 0.8s ease-out;
        }

        .hero-badge {
          animation: fadeIn 0.6s ease-out 0.2s both;
        }

        .hero-title {
          font-size: var(--font-size-hero);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          max-width: 800px;
          animation: fadeIn 0.6s ease-out 0.3s both;
        }

        .hero-subtitle {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.7;
          animation: fadeIn 0.6s ease-out 0.4s both;
        }

        .hero-actions {
          display: flex;
          gap: var(--space-md);
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeIn 0.6s ease-out 0.5s both;
        }

        .hero-stats {
          display: flex;
          align-items: center;
          gap: var(--space-xl);
          margin-top: var(--space-xl);
          padding: var(--space-lg) var(--space-2xl);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          backdrop-filter: blur(10px);
          animation: fadeIn 0.6s ease-out 0.6s both;
        }

        .hero-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .hero-stat-value {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .hero-stat-label {
          font-size: var(--font-size-xs);
          color: var(--text-tertiary);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .hero-stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border-subtle);
        }

        @media (max-width: 768px) {
          .hero {
            padding-top: calc(var(--nav-height) + var(--space-xl));
          }
          .hero-stats {
            flex-direction: column;
            gap: var(--space-md);
            padding: var(--space-lg);
          }
          .hero-stat-divider {
            width: 60px;
            height: 1px;
          }
          .hero-actions {
            flex-direction: column;
            width: 100%;
            padding: 0 var(--space-lg);
          }
        }
      `}</style>
    </section>
  );
}
