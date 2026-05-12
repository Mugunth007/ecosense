# 🌿 EcoSense — Sustainable Decision Engine

> A real-time, context-aware decision companion that helps users make smarter, more sustainable choices for commuting, food, and shopping — with actionable insights at the moment of decision.

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2015-black?logo=next.js)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🎯 Problem Statement

Every day, people make dozens of small decisions — how to travel, what to eat, what to buy. Individually, these choices seem insignificant. But collectively, they have a **massive impact on the environment**.

The problem is not intent — it's **lack of awareness and real-time guidance**:

- Sustainability data is not available at decision time
- Trade-offs between convenience, cost, and impact are unclear
- Existing solutions are passive, generic, or hard to act on
- Users are not nudged toward better choices in real-world scenarios

**EcoSense** solves this by providing **decision intelligence** — not dashboards — delivering context-aware, actionable sustainability insights at the exact moment of choice.

---

## 💡 Solution Approach

### Architecture

EcoSense uses a **layered decision engine** with four distinct stages:

```
User Input (Scenario)
        ↓
  Context Parser          → Extracts decision parameters
        ↓
  Impact Quantifier       → Calculates CO₂, water, energy using DEFRA/EPA data
        ↓
  Alternative Generator   → Ranks options by sustainability + convenience
        ↓
  Nudge Engine            → Delivers behavioral micro-copy with equivalency framing
        ↓
  Decision Card UI        → Premium visual output with actionable insights
```

### Key Design Decisions

1. **Real emissions data, not estimates**: All CO₂ factors sourced from verified datasets (DEFRA 2024, EPA, IPCC AR6, Poore & Nemecek 2018)
2. **Equivalency framing**: Converts abstract CO₂ numbers into relatable terms ("= charging 80 phones", "= driving 4 km")
3. **Trade-off scoring**: Every alternative is scored on both sustainability AND convenience — we never force trade-offs
4. **Behavioral nudges**: Context-aware micro-copy that reframes impact without friction
5. **Stateless design**: No user accounts or databases needed — instant analysis, zero friction

### Three Decision Scenarios

| Scenario | Input | What You Get |
|----------|-------|--------------|
| 🚗 **Commute** | Distance + transport mode | CO₂ per mode, cost comparison, greenest route |
| 🍱 **Food** | Meal selection | Carbon score, water usage, lower-impact alternatives |
| 📦 **Shopping** | Delivery + packaging + product | Total footprint, optimization suggestions |

---

## 🛠️ Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Framework** | Next.js 15 (App Router) | Server components, file-based routing, optimal performance |
| **Styling** | Vanilla CSS + Aceternity design | Glassmorphism, gradient borders, premium dark mode |
| **Typography** | Inter (Google Fonts) | Modern, highly legible sans-serif |
| **Data** | DEFRA/EPA emissions factors | Verified, peer-reviewed environmental datasets |
| **Architecture** | Layered decision engine | Separation of concerns: parse → quantify → generate → nudge |

---

## 📂 Project Structure

```
ecosense/
├── app/
│   ├── analyze/
│   │   └── page.js              # Decision analyzer (tabbed interface)
│   ├── components/
│   │   ├── Navbar.js            # Scroll-aware glassmorphism navbar
│   │   ├── Hero.js              # Animated hero with impact counter
│   │   ├── ScenarioCards.js     # Three scenario entry points
│   │   ├── HowItWorks.js       # Architecture explanation + flow diagram
│   │   ├── Footer.js            # Navigation footer
│   │   ├── CommuteForm.js       # Commute analysis input
│   │   ├── FoodForm.js          # Food analysis input
│   │   ├── ShoppingForm.js      # Shopping analysis input
│   │   └── DecisionCard.js      # Result visualization (dial, metrics, nudge)
│   ├── globals.css              # Complete design system (tokens, animations)
│   ├── layout.js                # Root layout with SEO metadata
│   └── page.js                  # Landing page
├── lib/
│   └── engine.js                # Core decision engine (data + computation)
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/MugunthPerumal/ecosense.git
cd ecosense

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Production Build

```bash
npm run build
npm start
```

---

## 📊 Data Sources

All emissions factors are sourced from peer-reviewed and government-published datasets:

- **DEFRA 2024** — UK Government GHG Conversion Factors for Company Reporting
- **EPA** — US Environmental Protection Agency emissions factors
- **IPCC AR6** — Intergovernmental Panel on Climate Change transport data
- **Poore & Nemecek (2018)** — "Reducing food's environmental impacts through producers and consumers" (Science)
- **Carbon Trust** — Packaging and logistics lifecycle assessments
- **MIT CTL** — Center for Transportation & Logistics delivery emissions research

---

## 🏗️ System Design

### Impact Quantifier
Calculates environmental cost using verified CO₂e (carbon dioxide equivalent) per unit:
- Transport: kg CO₂e per passenger-km
- Food: kg CO₂e per serving + water liters
- Shopping: kg CO₂e per order (delivery) + per item (packaging, product)

### Alternative Generator
Ranks all available options by emissions (ascending), calculates savings delta from current choice, and computes convenience scores.

### Equivalency Engine
Converts abstract CO₂ values into relatable real-world comparisons:
- 📱 Smartphone charges (0.0082 kg CO₂e each)
- 🚗 Km driven in car (0.171 kg CO₂e/km)
- 🌳 Hours of tree absorption (0.022 kg CO₂e/hr)
- 💡 Hours of LED bulb (0.01 kg CO₂e/hr)

### Nudge Engine
Generates severity-aware behavioral messages based on the impact score:
- **Critical** (0-30): Strong reframing with concrete alternatives
- **High** (30-55): Moderate urgency with percentage savings
- **Medium** (55-80): Gentle suggestion with annual projection
- **Low** (80-100): Positive reinforcement

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgements

Built for the **Grevoro Sustainability Hackathon** — tackling real-world sustainability challenges through technology.

---

<p align="center">
  <strong>Every choice has a footprint. Make yours count. 🌿</strong>
</p>
