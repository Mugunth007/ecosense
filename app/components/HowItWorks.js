"use client";

const steps = [
  {
    num: "01",
    title: "Describe Your Choice",
    description:
      "Tell EcoSense about your commute, meal, or shopping decision. Our context parser understands natural language and extracts the key details.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Quantify the Impact",
    description:
      "Our engine calculates the real environmental cost — CO₂ emissions, water usage, energy consumption — using verified emissions factors from DEFRA and EPA datasets.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Generate Alternatives",
    description:
      "We surface actionable, context-aware alternatives ranked by both sustainability score and convenience. No trade-off guessing — see the numbers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <line x1="2" y1="12" x2="22" y2="12" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Nudge & Act",
    description:
      "Get a personalized nudge — a micro-copy insight that reframes the impact in relatable terms. '= driving 4 km' or '= charging 80 phones.' You decide.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="hiw-header">
          <span className="badge">Architecture</span>
          <h2 className="hiw-title">
            Decision Intelligence, <span className="gradient-text">not dashboards.</span>
          </h2>
          <p className="hiw-subtitle">
            EcoSense uses a layered decision engine — parsing context, quantifying impact,
            generating alternatives, and delivering nudges — all in under 3 seconds.
          </p>
        </div>

        <div className="hiw-grid">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="hiw-step gradient-border"
              id={`hiw-step-${step.num}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="hiw-step-inner">
                <div className="hiw-step-header">
                  <span className="hiw-step-num">{step.num}</span>
                  <span className="hiw-step-icon">{step.icon}</span>
                </div>
                <h3 className="hiw-step-title">{step.title}</h3>
                <p className="hiw-step-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture diagram */}
        <div className="arch-diagram gradient-border">
          <div className="arch-inner">
            <div className="arch-label">System Flow</div>
            <div className="arch-flow">
              <div className="arch-node">
                <span className="arch-node-label">User Input</span>
              </div>
              <svg className="arch-arrow" width="40" height="16" viewBox="0 0 40 16">
                <path d="M0 8h32M28 3l6 5-6 5" fill="none" stroke="#22c55e" strokeWidth="1.5" />
              </svg>
              <div className="arch-node">
                <span className="arch-node-label">Context Parser</span>
              </div>
              <svg className="arch-arrow" width="40" height="16" viewBox="0 0 40 16">
                <path d="M0 8h32M28 3l6 5-6 5" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
              </svg>
              <div className="arch-node">
                <span className="arch-node-label">Impact Quantifier</span>
              </div>
              <svg className="arch-arrow" width="40" height="16" viewBox="0 0 40 16">
                <path d="M0 8h32M28 3l6 5-6 5" fill="none" stroke="#8b5cf6" strokeWidth="1.5" />
              </svg>
              <div className="arch-node">
                <span className="arch-node-label">Alternative Gen</span>
              </div>
              <svg className="arch-arrow" width="40" height="16" viewBox="0 0 40 16">
                <path d="M0 8h32M28 3l6 5-6 5" fill="none" stroke="#eab308" strokeWidth="1.5" />
              </svg>
              <div className="arch-node arch-node-final">
                <span className="arch-node-label">Decision Card</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .how-it-works {
          padding: var(--space-4xl) 0;
          position: relative;
        }

        .hiw-header {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-3xl);
        }

        .hiw-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .hiw-subtitle {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          max-width: 640px;
          line-height: 1.7;
        }

        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
          margin-bottom: var(--space-3xl);
        }

        .hiw-step {
          animation: fadeInUp 0.6s ease-out both;
        }

        .hiw-step-inner {
          padding: var(--space-xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          height: 100%;
        }

        .hiw-step-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .hiw-step-num {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          color: var(--text-muted);
          letter-spacing: -0.02em;
        }

        .hiw-step-icon {
          color: var(--accent-primary);
          opacity: 0.6;
        }

        .hiw-step-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
        }

        .hiw-step-desc {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.7;
        }

        /* Architecture diagram */
        .arch-diagram {
          margin-top: var(--space-xl);
        }

        .arch-inner {
          padding: var(--space-2xl);
        }

        .arch-label {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: var(--space-lg);
        }

        .arch-flow {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-sm);
          flex-wrap: wrap;
        }

        .arch-node {
          padding: var(--space-sm) var(--space-md);
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          font-size: var(--font-size-xs);
          font-weight: 600;
          white-space: nowrap;
        }

        .arch-node-final {
          background: var(--accent-glow);
          border-color: var(--border-glow);
          color: var(--accent-primary);
        }

        .arch-arrow {
          flex-shrink: 0;
        }

        @media (max-width: 1024px) {
          .hiw-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hiw-grid {
            grid-template-columns: 1fr;
          }
          .hiw-title {
            font-size: var(--font-size-3xl);
          }
          .arch-flow {
            flex-direction: column;
          }
          .arch-arrow {
            transform: rotate(90deg);
          }
        }
      `}</style>
    </section>
  );
}
