"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`} id="navbar">
      <div className="navbar-inner container">
        <Link href="/" className="navbar-brand" id="navbar-brand">
          <span className="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="url(#navGrad)" strokeWidth="2.5" />
              <path d="M16 8C16 8 10 14 10 18C10 21.3 12.7 24 16 24C19.3 24 22 21.3 22 18C22 14 16 8 16 8Z" fill="url(#navGrad)" />
              <defs>
                <linearGradient id="navGrad" x1="4" y1="4" x2="28" y2="28">
                  <stop stopColor="#22c55e" />
                  <stop offset="0.5" stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="navbar-title">EcoSense</span>
        </Link>

        <div className="navbar-links">
          <Link href="/#scenarios" className="navbar-link" id="nav-scenarios">
            Scenarios
          </Link>
          <Link href="/#how-it-works" className="navbar-link" id="nav-how-it-works">
            How It Works
          </Link>
          <Link href="/analyze" className="btn btn-primary btn-nav" id="nav-analyze-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v18M3 12h18" />
            </svg>
            Analyze Decision
          </Link>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--nav-height);
          display: flex;
          align-items: center;
          z-index: 100;
          transition: all var(--transition-base);
          border-bottom: 1px solid transparent;
        }

        .navbar-scrolled {
          background: rgba(9, 9, 11, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom-color: var(--border-subtle);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
          text-decoration: none;
          color: var(--text-primary);
        }

        .navbar-logo {
          display: flex;
          align-items: center;
        }

        .navbar-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: var(--space-lg);
        }

        .navbar-link {
          font-size: var(--font-size-sm);
          font-weight: 500;
          color: var(--text-secondary);
          transition: color var(--transition-fast);
          text-decoration: none;
        }

        .navbar-link:hover {
          color: var(--text-primary);
        }

        .btn-nav {
          padding: 8px 16px;
          font-size: var(--font-size-xs);
        }

        @media (max-width: 768px) {
          .navbar-links {
            gap: var(--space-md);
          }
          .navbar-link {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
