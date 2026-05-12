"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="url(#footGrad)" strokeWidth="2" />
                <path d="M16 8C16 8 10 14 10 18C10 21.3 12.7 24 16 24C19.3 24 22 21.3 22 18C22 14 16 8 16 8Z" fill="url(#footGrad)" />
                <defs>
                  <linearGradient id="footGrad" x1="4" y1="4" x2="28" y2="28">
                    <stop stopColor="#22c55e" />
                    <stop offset="1" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="footer-brand-name">EcoSense</span>
            </div>
            <p className="footer-tagline">
              Real-time sustainable decision intelligence.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <h4 className="footer-col-title">Product</h4>
              <Link href="/analyze?tab=commute" className="footer-link">Commute Analyzer</Link>
              <Link href="/analyze?tab=food" className="footer-link">Food Analyzer</Link>
              <Link href="/analyze?tab=shopping" className="footer-link">Shopping Analyzer</Link>
            </div>
            <div className="footer-col">
              <h4 className="footer-col-title">Resources</h4>
              <Link href="#how-it-works" className="footer-link">How It Works</Link>
              <Link href="#scenarios" className="footer-link">Scenarios</Link>
              <a href="https://github.com" className="footer-link" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 EcoSense. Built for the Grevoro Sustainability Hackathon.
          </p>
          <p className="footer-powered">
            Powered by real emissions data from DEFRA &amp; EPA
          </p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: var(--space-3xl) 0 var(--space-xl);
          border-top: 1px solid var(--border-subtle);
          position: relative;
          z-index: 1;
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          gap: var(--space-3xl);
          margin-bottom: var(--space-2xl);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          max-width: 300px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }

        .footer-brand-name {
          font-size: var(--font-size-lg);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .footer-tagline {
          font-size: var(--font-size-sm);
          color: var(--text-tertiary);
        }

        .footer-links {
          display: flex;
          gap: var(--space-3xl);
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }

        .footer-col-title {
          font-size: var(--font-size-xs);
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: var(--space-xs);
        }

        .footer-link {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .footer-link:hover {
          color: var(--text-primary);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--space-xl);
          border-top: 1px solid var(--border-subtle);
        }

        .footer-copy,
        .footer-powered {
          font-size: var(--font-size-xs);
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .footer-inner {
            flex-direction: column;
            gap: var(--space-xl);
          }
          .footer-bottom {
            flex-direction: column;
            gap: var(--space-sm);
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
