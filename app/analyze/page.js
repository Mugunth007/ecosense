"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CommuteForm from "../components/CommuteForm";
import FoodForm from "../components/FoodForm";
import ShoppingForm from "../components/ShoppingForm";
import DecisionCard from "../components/DecisionCard";

const TABS = [
  {
    key: "commute",
    label: "Commute",
    color: "#22c55e",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    ),
  },
  {
    key: "food",
    label: "Food",
    color: "#06b6d4",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
      </svg>
    ),
  },
  {
    key: "shopping",
    label: "Shopping",
    color: "#8b5cf6",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
];

function AnalyzeContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "commute";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [results, setResults] = useState({
    commute: null,
    food: null,
    shopping: null,
  });

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && TABS.find((t) => t.key === tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const handleResult = (scenario, result) => {
    setResults((prev) => ({ ...prev, [scenario]: result }));
  };

  return (
    <div className="analyze-layout">
      {/* Tabs */}
      <div className="tabs-bar" id="tabs-bar">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`tab-btn ${activeTab === tab.key ? "tab-active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
            id={`tab-${tab.key}`}
            style={{ "--tab-color": tab.color }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="analyze-content">
        <div className="analyze-form-col">
          {activeTab === "commute" && (
            <CommuteForm onResult={(r) => handleResult("commute", r)} />
          )}
          {activeTab === "food" && (
            <FoodForm onResult={(r) => handleResult("food", r)} />
          )}
          {activeTab === "shopping" && (
            <ShoppingForm onResult={(r) => handleResult("shopping", r)} />
          )}
        </div>

        <div className="analyze-result-col">
          {results[activeTab] ? (
            <DecisionCard result={results[activeTab]} scenario={activeTab} />
          ) : (
            <div className="empty-state" id="empty-state">
              <div className="empty-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                </svg>
              </div>
              <h3 className="empty-title">Ready to analyze</h3>
              <p className="empty-desc">
                Fill in the form and click &ldquo;Analyze Impact&rdquo; to see
                your decision&rsquo;s environmental footprint, alternatives, and
                actionable insights.
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .analyze-layout {
          display: flex;
          flex-direction: column;
          gap: var(--space-xl);
        }

        .tabs-bar {
          display: flex;
          gap: var(--space-sm);
          padding: 4px;
          background: var(--bg-glass);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
          width: fit-content;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          padding: var(--space-sm) var(--space-lg);
          font-family: var(--font-family);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--text-tertiary);
          background: transparent;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--text-secondary);
          background: var(--bg-glass-hover);
        }

        .tab-active {
          color: var(--tab-color);
          background: color-mix(in srgb, var(--tab-color) 10%, transparent);
          box-shadow: 0 0 12px color-mix(in srgb, var(--tab-color) 15%, transparent);
        }

        .analyze-content {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: var(--space-2xl);
          align-items: start;
        }

        .analyze-form-col {
          position: sticky;
          top: calc(var(--nav-height) + var(--space-xl));
          padding: var(--space-xl);
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-lg);
        }

        .analyze-result-col {
          min-height: 400px;
        }

        /* Empty state */
        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: var(--space-4xl) var(--space-xl);
          gap: var(--space-md);
          border: 1px dashed var(--border-subtle);
          border-radius: var(--radius-lg);
          min-height: 400px;
        }

        .empty-icon {
          color: var(--text-muted);
          opacity: 0.5;
          animation: float 4s ease-in-out infinite;
        }

        .empty-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--text-tertiary);
        }

        .empty-desc {
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          max-width: 400px;
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .analyze-content {
            grid-template-columns: 1fr;
          }
          .analyze-form-col {
            position: static;
          }
          .tabs-bar {
            width: 100%;
          }
          .tab-btn {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <>
      <Navbar />
      <main className="analyze-page" id="analyze-page">
        <div className="container">
          <div className="analyze-header">
            <span className="badge">Decision Engine</span>
            <h1 className="analyze-title">
              Analyze your <span className="gradient-text">decision</span>
            </h1>
            <p className="analyze-subtitle">
              Choose a scenario, input your current choice, and get instant
              sustainability insights with actionable alternatives.
            </p>
          </div>

          <Suspense fallback={<div className="spinner" style={{ margin: "2rem auto" }} />}>
            <AnalyzeContent />
          </Suspense>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .analyze-page {
          padding: calc(var(--nav-height) + var(--space-2xl)) 0 var(--space-4xl);
          min-height: 100vh;
          position: relative;
          z-index: 1;
        }

        .analyze-header {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          margin-bottom: var(--space-2xl);
        }

        .analyze-title {
          font-size: var(--font-size-4xl);
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .analyze-subtitle {
          font-size: var(--font-size-lg);
          color: var(--text-secondary);
          max-width: 600px;
        }

        @media (max-width: 768px) {
          .analyze-title {
            font-size: var(--font-size-3xl);
          }
        }
      `}</style>
    </>
  );
}
