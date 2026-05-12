"use client";

import { generateNudge } from "@/lib/engine";

/**
 * DecisionCard — renders the analysis result as a premium card with:
 * - Impact score dial
 * - CO₂ comparison
 * - Alternative rankings
 * - Equivalency framings
 * - Behavioral nudge
 */
export default function DecisionCard({ result, scenario }) {
  if (!result) return null;

  const nudge = generateNudge(scenario, result);

  return (
    <div className="decision-card" id="decision-card">
      {/* Nudge Banner */}
      {nudge && (
        <div className="nudge-banner" id="nudge-banner">
          <div className="nudge-icon">💡</div>
          <p className="nudge-text">{nudge}</p>
        </div>
      )}

      {/* Current Choice */}
      <div className="current-choice gradient-border" id="current-choice">
        <div className="current-inner">
          <div className="current-header">
            <h3 className="current-title">Your Current Choice</h3>
            <div
              className="impact-badge"
              style={{ "--badge-color": result.current?.impact?.color }}
              id="impact-badge"
            >
              <span className="impact-dot" />
              {result.current?.impact?.level}
            </div>
          </div>

          <div className="current-body">
            {/* Impact Score Dial */}
            <div className="score-dial" id="score-dial">
              <svg viewBox="0 0 120 120" className="dial-svg">
                <circle
                  cx="60" cy="60" r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="8"
                />
                <circle
                  cx="60" cy="60" r="52"
                  fill="none"
                  stroke={result.current?.impact?.color}
                  strokeWidth="8"
                  strokeDasharray={`${(result.current?.score / 100) * 327} 327`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                  className="dial-progress"
                />
              </svg>
              <div className="dial-center">
                <span className="dial-value">{result.current?.score}</span>
                <span className="dial-label">/ 100</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="metrics">
              {scenario === "commute" && (
                <>
                  <div className="metric">
                    <span className="metric-value">{result.current?.co2}</span>
                    <span className="metric-unit">kg CO₂</span>
                  </div>
                  <div className="metric">
                    <span className="metric-value">₹{result.current?.cost}</span>
                    <span className="metric-unit">trip cost</span>
                  </div>
                </>
              )}
              {scenario === "food" && (
                <>
                  <div className="metric">
                    <span className="metric-value">{result.current?.co2PerServing}</span>
                    <span className="metric-unit">kg CO₂</span>
                  </div>
                  <div className="metric">
                    <span className="metric-value">{result.current?.water_liters}L</span>
                    <span className="metric-unit">water used</span>
                  </div>
                </>
              )}
              {scenario === "shopping" && (
                <>
                  <div className="metric">
                    <span className="metric-value">{result.current?.totalCo2}</span>
                    <span className="metric-unit">kg CO₂ total</span>
                  </div>
                  <div className="metric">
                    <span className="metric-value">{result.current?.quantity}</span>
                    <span className="metric-unit">item(s)</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Equivalencies */}
          {result.current?.equivalencies?.length > 0 && (
            <div className="equivalencies" id="equivalencies">
              <span className="eq-label">That's equivalent to:</span>
              <div className="eq-items">
                {result.current.equivalencies.map((eq) => (
                  <span key={eq.key} className="eq-item">
                    <span className="eq-icon">{eq.icon}</span>
                    <span className="eq-count">{eq.count}</span>
                    <span className="eq-unit">{eq.unit}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Alternatives */}
      <div className="alternatives-section" id="alternatives-section">
        <h3 className="alt-title">
          {scenario === "shopping" ? "💡 Suggested Changes" : "🌿 Greener Alternatives"}
        </h3>
        <div className="alt-list">
          {(scenario === "shopping" ? result.suggestions : result.alternatives)
            ?.slice(0, 5)
            .map((alt, i) => (
              <div
                key={alt.key}
                className={`alt-item glass-card ${i === 0 ? "alt-best" : ""}`}
                id={`alt-item-${i}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {i === 0 && <span className="alt-best-badge">Best Option</span>}
                <div className="alt-main">
                  <div className="alt-info">
                    <span className="alt-icon">{alt.icon}</span>
                    <div>
                      <span className="alt-name">
                        {scenario === "shopping" ? alt.change : alt.label}
                      </span>
                      <span className="alt-desc">{alt.description}</span>
                    </div>
                  </div>
                  <div className="alt-stats">
                    <div className="alt-co2-saved">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m6 15 6-6 6 6" />
                      </svg>
                      {alt.co2Saved} kg saved
                    </div>
                    {scenario === "commute" && (
                      <span className={`alt-cost ${alt.costDiff <= 0 ? "cost-save" : "cost-more"}`}>
                        {alt.costDiff <= 0 ? `Save ₹${Math.abs(alt.costDiff)}` : `+₹${alt.costDiff}`}
                      </span>
                    )}
                    {scenario === "food" && alt.waterSaved > 0 && (
                      <span className="alt-water">💧 {alt.waterSaved}L saved</span>
                    )}
                  </div>
                </div>
                {/* Mini equivalency */}
                {alt.equivalencies?.length > 0 && (
                  <div className="alt-eq">
                    = {alt.equivalencies[0].count} {alt.equivalencies[0].unit} {alt.equivalencies[0].icon}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>

      <style jsx>{`
        .decision-card {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
          animation: fadeInUp 0.5s ease-out;
        }

        /* Nudge banner */
        .nudge-banner {
          display: flex;
          gap: var(--space-md);
          padding: var(--space-lg);
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.08), rgba(6, 182, 212, 0.05));
          border: 1px solid rgba(34, 197, 94, 0.15);
          border-radius: var(--radius-lg);
          animation: fadeIn 0.6s ease-out 0.3s both;
        }
        .nudge-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .nudge-text {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.7;
        }

        /* Current choice */
        .current-inner {
          padding: var(--space-xl);
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .current-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .current-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
        }
        .impact-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--badge-color);
          background: color-mix(in srgb, var(--badge-color) 10%, transparent);
          border: 1px solid color-mix(in srgb, var(--badge-color) 20%, transparent);
        }
        .impact-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--badge-color);
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .current-body {
          display: flex;
          align-items: center;
          gap: var(--space-2xl);
        }

        /* Score dial */
        .score-dial {
          position: relative;
          width: 120px;
          height: 120px;
          flex-shrink: 0;
        }
        .dial-svg {
          width: 100%;
          height: 100%;
        }
        .dial-progress {
          transition: stroke-dasharray 1s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dial-center {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .dial-value {
          font-size: var(--font-size-3xl);
          font-weight: 800;
          line-height: 1;
        }
        .dial-label {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }

        .metrics {
          display: flex;
          gap: var(--space-2xl);
        }
        .metric {
          display: flex;
          flex-direction: column;
        }
        .metric-value {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .metric-unit {
          font-size: var(--font-size-xs);
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Equivalencies */
        .equivalencies {
          padding-top: var(--space-md);
          border-top: 1px solid var(--border-subtle);
        }
        .eq-label {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
          display: block;
          margin-bottom: var(--space-sm);
        }
        .eq-items {
          display: flex;
          gap: var(--space-lg);
          flex-wrap: wrap;
        }
        .eq-item {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
        .eq-icon {
          font-size: 1rem;
        }
        .eq-count {
          font-weight: 700;
          color: var(--text-primary);
        }

        /* Alternatives */
        .alt-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--space-md);
        }
        .alt-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .alt-item {
          padding: var(--space-md) var(--space-lg);
          animation: slideInRight 0.4s ease-out both;
          position: relative;
        }
        .alt-best {
          border-color: rgba(34, 197, 94, 0.2);
          background: rgba(34, 197, 94, 0.04);
        }
        .alt-best-badge {
          position: absolute;
          top: -8px;
          right: 16px;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--accent-primary);
          color: var(--bg-primary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .alt-main {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--space-md);
        }
        .alt-info {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }
        .alt-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        .alt-name {
          font-size: var(--font-size-sm);
          font-weight: 600;
          display: block;
        }
        .alt-desc {
          font-size: var(--font-size-xs);
          color: var(--text-tertiary);
          display: block;
        }
        .alt-stats {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          flex-shrink: 0;
        }
        .alt-co2-saved {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--accent-primary);
        }
        .cost-save {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--accent-primary);
        }
        .cost-more {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--text-tertiary);
        }
        .alt-water {
          font-size: var(--font-size-xs);
          color: #06b6d4;
        }
        .alt-eq {
          margin-top: 6px;
          padding-top: 6px;
          border-top: 1px solid var(--border-subtle);
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .current-body {
            flex-direction: column;
            align-items: flex-start;
          }
          .alt-main {
            flex-direction: column;
            align-items: flex-start;
          }
          .metrics {
            flex-wrap: wrap;
            gap: var(--space-lg);
          }
        }
      `}</style>
    </div>
  );
}
