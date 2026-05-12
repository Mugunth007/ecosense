"use client";

import { useState, useMemo } from "react";
import {
  TRANSPORT_EMISSIONS,
  analyzeCommute,
  getSustainabilityScore,
  getImpactLevel,
} from "@/lib/engine";

export default function CommuteForm({ onResult }) {
  const [distance, setDistance] = useState("");
  const [mode, setMode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    const d = parseFloat(distance);
    if (!d || !mode) return;
    setLoading(true);
    /* Simulate brief processing delay for UX */
    setTimeout(() => {
      const result = analyzeCommute(d, mode);
      onResult(result);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="form-panel" id="commute-form">
      <div className="form-header">
        <div className="form-icon-wrap">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
          </svg>
        </div>
        <div>
          <h3 className="form-title">Commute Analyzer</h3>
          <p className="form-subtitle">
            Compare carbon footprints across transport modes
          </p>
        </div>
      </div>

      <div className="form-body">
        <div className="form-group">
          <label className="label" htmlFor="commute-distance">
            Distance (km)
          </label>
          <input
            id="commute-distance"
            type="number"
            className="input"
            placeholder="e.g. 12"
            min="0.1"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="label" htmlFor="commute-mode">
            Your Current Transport Mode
          </label>
          <select
            id="commute-mode"
            className="select"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="">Select a mode...</option>
            {Object.entries(TRANSPORT_EMISSIONS).map(([key, m]) => (
              <option key={key} value={key}>
                {m.icon} {m.label}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn btn-primary btn-lg form-submit"
          onClick={handleAnalyze}
          disabled={!distance || !mode || loading}
          id="commute-analyze-btn"
        >
          {loading ? (
            <>
              <span className="spinner" /> Analyzing...
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              Analyze Impact
            </>
          )}
        </button>
      </div>

      <style jsx>{`
        .form-panel {
          animation: fadeIn 0.4s ease-out;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }

        .form-icon-wrap {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
          background: rgba(34, 197, 94, 0.1);
          color: #22c55e;
          border: 1px solid rgba(34, 197, 94, 0.2);
        }

        .form-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
        }

        .form-subtitle {
          font-size: var(--font-size-sm);
          color: var(--text-tertiary);
        }

        .form-body {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-submit {
          width: 100%;
          margin-top: var(--space-sm);
        }

        .form-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
