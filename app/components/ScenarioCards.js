"use client";

import Link from "next/link";

const scenarios = [
  {
    id: "commute",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
    title: "Commute",
    subtitle: "How you travel matters",
    description:
      "Compare the carbon footprint of driving, ride-sharing, public transit, cycling, and walking. Get the greenest route that still fits your schedule.",
    stats: { impact: "2.3 kg CO₂", label: "avg saved per trip" },
    color: "#22c55e",
    tab: "commute",
  },
  {
    id: "food",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    ),
    title: "Food",
    subtitle: "What you eat has an impact",
    description:
      "Understand the environmental cost of your meals — from farm to plate. Discover lower-impact alternatives that taste just as good.",
    stats: { impact: "1.8 kg CO₂", label: "avg saved per meal" },
    color: "#06b6d4",
    tab: "food",
  },
  {
    id: "shopping",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    title: "Shopping",
    subtitle: "Every purchase leaves a trace",
    description:
      "See how packaging, delivery speed, and product choices affect the planet. Find sustainable alternatives without sacrificing convenience.",
    stats: { impact: "0.9 kg CO₂", label: "avg saved per order" },
    color: "#8b5cf6",
    tab: "shopping",
  },
];

export default function ScenarioCards() {
  return (
    <section className="scenarios" id="scenarios">
      <div className="container">
        <div className="scenarios-header">
          <span className="badge">Decision Scenarios</span>
          <h2 className="scenarios-title">
            Three decisions. <span className="gradient-text">Infinite impact.</span>
          </h2>
          <p className="scenarios-subtitle">
            Every day, your choices in commuting, eating, and shopping shape the
            planet. EcoSense provides real-time intelligence for each.
          </p>
        </div>

        <div className="scenarios-grid">
          {scenarios.map((s, i) => (
            <Link
              href={`/analyze?tab=${s.tab}`}
              key={s.id}
              className="scenario-card glass-card"
              id={`scenario-card-${s.id}`}
              style={{
                animationDelay: `${i * 0.12}s`,
                "--card-accent": s.color,
              }}
            >
              <div className="scenario-icon-wrap">
                <div className="scenario-icon" style={{ color: s.color }}>
                  {s.icon}
                </div>
              </div>
              <h3 className="scenario-title">{s.title}</h3>
              <p className="scenario-subtitle-text">{s.subtitle}</p>
              <p className="scenario-desc">{s.description}</p>
              <div className="scenario-stat">
                <span className="scenario-stat-value" style={{ color: s.color }}>
                  {s.stats.impact}
                </span>
                <span className="scenario-stat-label">{s.stats.label}</span>
              </div>
              <div className="scenario-cta">
                Analyze →
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scenarios {
          padding: var(--space-4xl) 0;
          position: relative;
        }

        .scenarios-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-3xl);
        }

        .scenarios-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .scenarios-subtitle {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.7;
        }

        .scenarios-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }

        .scenario-card {
          padding: var(--space-2xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          text-decoration: none;
          color: var(--text-primary);
          animation: fadeInUp 0.6s ease-out both;
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .scenario-card::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--card-accent);
          transform: scaleX(0);
          transition: transform var(--transition-base);
        }

        .scenario-card:hover::after {
          transform: scaleX(1);
        }

        .scenario-icon-wrap {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-subtle);
        }

        .scenario-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          letter-spacing: -0.01em;
        }

        .scenario-subtitle-text {
          font-size: var(--font-size-sm);
          color: var(--text-tertiary);
          font-weight: 500;
          margin-top: -8px;
        }

        .scenario-desc {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.7;
          flex: 1;
        }

        .scenario-stat {
          display: flex;
          align-items: baseline;
          gap: var(--space-sm);
          padding-top: var(--space-md);
          border-top: 1px solid var(--border-subtle);
        }

        .scenario-stat-value {
          font-size: var(--font-size-lg);
          font-weight: 800;
        }

        .scenario-stat-label {
          font-size: var(--font-size-xs);
          color: var(--text-tertiary);
        }

        .scenario-cta {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--card-accent);
          opacity: 0;
          transform: translateX(-8px);
          transition: all var(--transition-base);
        }

        .scenario-card:hover .scenario-cta {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 768px) {
          .scenarios-grid {
            grid-template-columns: 1fr;
          }
          .scenarios-title {
            font-size: var(--font-size-3xl);
          }
        }
      `}</style>
    </section>
  );
}
