"use client";

import { useState } from "react";
import { FOOD_EMISSIONS, analyzeFood } from "@/lib/engine";

export default function FoodForm({ onResult }) {
  const [meal, setMeal] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {
    if (!meal) return;
    setLoading(true);
    setTimeout(() => {
      const result = analyzeFood(meal);
      onResult(result);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="form-panel" id="food-form">
      <div className="form-header">
        <div className="form-icon-wrap" style={{ background: "rgba(6, 182, 212, 0.1)", borderColor: "rgba(6, 182, 212, 0.2)", color: "#06b6d4" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
            <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
            <line x1="6" y1="1" x2="6" y2="4" />
            <line x1="10" y1="1" x2="10" y2="4" />
            <line x1="14" y1="1" x2="14" y2="4" />
          </svg>
        </div>
        <div>
          <h3 className="form-title">Food Analyzer</h3>
          <p className="form-subtitle">
            Understand the environmental cost of your meals
          </p>
        </div>
      </div>

      <div className="form-body">
        <div className="form-group">
          <label className="label" htmlFor="food-meal">
            What are you eating?
          </label>
          <select
            id="food-meal"
            className="select"
            value={meal}
            onChange={(e) => setMeal(e.target.value)}
          >
            <option value="">Select a meal...</option>
            <optgroup label="🥩 Non-Vegetarian">
              {Object.entries(FOOD_EMISSIONS)
                .filter(([, f]) => f.category === "non-veg")
                .map(([key, f]) => (
                  <option key={key} value={key}>
                    {f.icon} {f.label}
                  </option>
                ))}
            </optgroup>
            <optgroup label="🧀 Vegetarian">
              {Object.entries(FOOD_EMISSIONS)
                .filter(([, f]) => f.category === "vegetarian")
                .map(([key, f]) => (
                  <option key={key} value={key}>
                    {f.icon} {f.label}
                  </option>
                ))}
            </optgroup>
            <optgroup label="🌱 Vegan">
              {Object.entries(FOOD_EMISSIONS)
                .filter(([, f]) => f.category === "vegan")
                .map(([key, f]) => (
                  <option key={key} value={key}>
                    {f.icon} {f.label}
                  </option>
                ))}
            </optgroup>
          </select>
        </div>

        <button
          className="btn btn-primary btn-lg form-submit"
          onClick={handleAnalyze}
          disabled={!meal || loading}
          id="food-analyze-btn"
          style={{ "--accent-primary": "#06b6d4" }}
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
          border: 1px solid;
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
