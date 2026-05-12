"use client";

import { useState } from "react";
import { SHOPPING_EMISSIONS, analyzeShopping } from "@/lib/engine";

export default function ShoppingForm({ onResult }) {
  const [delivery, setDelivery] = useState("");
  const [packaging, setPackaging] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [loading, setLoading] = useState(false);

  const deliveryOptions = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k, v]) => v.co2PerOrder !== undefined
  );
  const packagingOptions = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k]) => k.startsWith("packaging_")
  );
  const productOptions = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k]) => k.startsWith("product_")
  );

  const handleAnalyze = () => {
    if (!delivery || !packaging || !product) return;
    setLoading(true);
    setTimeout(() => {
      const result = analyzeShopping(delivery, packaging, product, parseInt(quantity) || 1);
      onResult(result);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="form-panel" id="shopping-form">
      <div className="form-header">
        <div className="form-icon-wrap" style={{ background: "rgba(139, 92, 246, 0.1)", borderColor: "rgba(139, 92, 246, 0.2)", color: "#8b5cf6" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <div>
          <h3 className="form-title">Shopping Analyzer</h3>
          <p className="form-subtitle">
            See how delivery, packaging &amp; products affect the planet
          </p>
        </div>
      </div>

      <div className="form-body">
        <div className="form-row">
          <div className="form-group">
            <label className="label" htmlFor="shop-delivery">
              Delivery Method
            </label>
            <select
              id="shop-delivery"
              className="select"
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
            >
              <option value="">Select delivery...</option>
              {deliveryOptions.map(([key, opt]) => (
                <option key={key} value={key}>
                  {opt.icon} {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="label" htmlFor="shop-packaging">
              Packaging Type
            </label>
            <select
              id="shop-packaging"
              className="select"
              value={packaging}
              onChange={(e) => setPackaging(e.target.value)}
            >
              <option value="">Select packaging...</option>
              {packagingOptions.map(([key, opt]) => (
                <option key={key} value={key}>
                  {opt.icon} {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="label" htmlFor="shop-product">
              Product Category
            </label>
            <select
              id="shop-product"
              className="select"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              <option value="">Select product...</option>
              {productOptions.map(([key, opt]) => (
                <option key={key} value={key}>
                  {opt.icon} {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="label" htmlFor="shop-quantity">
              Quantity
            </label>
            <input
              id="shop-quantity"
              type="number"
              className="input"
              min="1"
              max="50"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary btn-lg form-submit"
          onClick={handleAnalyze}
          disabled={!delivery || !packaging || !product || loading}
          id="shopping-analyze-btn"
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
          flex: 1;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-md);
        }
        .form-submit {
          width: 100%;
          margin-top: var(--space-sm);
        }
        .form-submit:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
