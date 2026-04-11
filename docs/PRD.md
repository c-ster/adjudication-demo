# Product Requirements Document: NPSF Adjudication War Gaming System (Demo)

## 1. Overview

### Product Name
NPSF Adjudication War Gaming System — Interactive Demo

### Purpose
Demonstrate AI-assisted multi-domain war game adjudication to senior military leadership (three-star flag officer level). The demo enables hands-on exploration of how computational combat models, human-in-the-loop adjudication, and what-if branching combine to support strategic decision-making.

### Audience
- Primary: Three-star flag officer studying adjudication in war gaming
- Secondary: NPS faculty, military researchers, defense technology stakeholders

### Origin
Rebuilt from the NPSF Adjudication War Gaming System (github.com/c-ster/adjudication-war-gaming-system), which implements a full-stack white cell adjudication system with FastAPI, React, PostgreSQL, and Redis. This demo distills the core value proposition into a zero-friction, presentation-ready experience.

---

## 2. Scenario

### "Operation Pacific Shield"
A contested multi-domain scenario set in the South China Sea, centered around the Scarborough Shoal and Spratly Islands area.

**Blue Force (US/Allied)**
- Carrier Strike Group: 1 CVN, 2 DDG, 1 CG, 1 SSN, plus amphibious assets
- Marine Expeditionary Unit: Infantry battalion, HIMARS battery, air defense unit
- Forward logistics: 2 supply depots, sea and air supply routes

**Red Force (Adversary)**
- Surface combatant group: Type 055, Type 052D destroyers, missile boats
- Submarine: Type 039A
- Shore-based: Coastal defense missiles, air defense, mechanized infantry garrison

**Situation**: Blue forces are conducting freedom of navigation operations while Red forces contest access through a combination of naval presence, shore-based anti-ship missiles, and submarine interdiction. Three critical decisions are pending adjudication.

---

## 3. Requirements

### R1: Zero-Friction Access
- Accessible via a single Vercel URL — no installation, no Docker, no database
- No login wall; optional guest name entry for personalization
- Works in any modern browser (Chrome, Safari, Edge)

### R2: Pre-Loaded Scenario
- "Operation Pacific Shield" is fully populated on first load
- ~15-20 units per side across maritime, ground, and logistics domains
- All positions, statuses, and supply levels pre-configured
- Three pending decisions ready for adjudication

### R3: Guided 4-Step Demo Flow
1. **Situational Awareness**: Full operational picture with scenario brief
2. **Review Decisions**: Examine 3 pending moves with automated assessments
3. **Adjudicate**: Approve, modify, or reject each decision
4. **Outcomes + What-If**: View consequences and explore alternate timelines

### R4: Interactive Tactical Map
- Dark military-themed basemap (command-center aesthetic)
- NATO-style military symbology for unit markers
- Blue forces in cyan, Red forces in red
- Threat zone overlays (semi-transparent red polygons)
- Movement arrows for pending/executed moves
- Click-to-select with unit detail popovers
- Smooth fly-to animations when focusing on decisions

### R5: What-If Branching (Key Differentiator)
- Fork the timeline at any adjudication decision point
- Automatically re-run combat models with alternate choices
- Side-by-side comparison of two branches showing:
  - Force readiness deltas
  - Casualty projections
  - Supply status changes
  - Mission success probability
- Map toggle between branches to see different force positions

### R6: NPSF Branding + Command-Center Aesthetic
- Dark navy/charcoal backgrounds (slate-950, slate-900)
- NPSF logo prominently displayed
- Accent colors: cyan (Blue force/primary), red (Red force/danger), amber (alerts/warnings)
- Clean typography: Inter for UI, JetBrains Mono for data
- Professional, authoritative feel — not a consumer SaaS dashboard

### R7: Tablet-Friendly
- Responsive layout works at iPad dimensions (768x1024, 1024x768)
- Touch-friendly tap targets (minimum 44px)
- Map supports touch gestures (pinch-zoom, pan)
- Collapsible sidebar for smaller screens

### R8: Client-Side Computation
- All combat models run in the browser (TypeScript)
- No backend API calls — pure static deployment
- Scenario data is embedded as typed TypeScript objects
- No environment variables required

### R9: Presentation Polish
- Animated transitions between steps (Framer Motion)
- Metric counter animations
- Smooth card expand/collapse
- Professional loading states

### R10: Analytics Visualizations
- Readiness gauges (circular SVG)
- Force ratio comparisons (stacked bars)
- Supply level charts (grouped bars by type)
- Effectiveness radar (multi-axis Blue vs Red)
- Casualty projections with before/after deltas

---

## 4. Three Pending Decisions (Demo Content)

### Decision 1: Maritime Strike
- **Type**: Attack / Engagement
- **Domain**: Maritime
- **Description**: Blue DDG-89 Mustin fires anti-ship cruise missiles at Red Type 052D surface action group detected near Scarborough Shoal
- **Combat Model**: Lanchester Square Law
- **Key Tension**: High success probability but exposes DDG to counter-fire from shore-based missiles

### Decision 2: Ground Reinforcement
- **Type**: Reposition / Reinforce
- **Domain**: Ground
- **Description**: Reposition Marine infantry battalion from defensive positions on Thitu Island to amphibious assault posture for potential island seizure operation
- **Combat Model**: Ground unit effectiveness calculation
- **Key Tension**: Improves offensive capability but temporarily weakens island defense and increases fatigue

### Decision 3: Supply Convoy
- **Type**: Resupply / Logistics
- **Domain**: Logistics
- **Description**: Route emergency resupply convoy through contested waters from Clark Air Base to forward supply depot near Scarborough Shoal
- **Combat Model**: Convoy risk assessment
- **Key Tension**: Critical supplies needed but route passes through high-threat submarine interdiction zone

---

## 5. Combat Engine (Ported from Python)

### Lanchester's Square Law (Modern Combat)
- Combat power = strength^2 x effectiveness
- Success probability based on power ratio
- Used for: maritime engagements, combined arms

### Lanchester's Linear Law (Attrition)
- Rate of loss proportional to combatant count
- Used for: prolonged ground engagements

### Basic Attrition Model (Sustained Operations)
- Percentage-based attrition per time unit
- Attacker: 5% base, Defender: 3% base (defender advantage)
- Used for: logistics, endurance calculations

### Maritime Readiness
- Weighted average: Hull 40%, Propulsion 30%, Weapons 20%, Sensors 10%
- Damage cascades across subsystems

### Ground Unit Effectiveness
- combat_power x personnel_ratio x (1 - fatigue x 0.3) x (0.7 + morale x 0.3) x (0.5 + min_supply x 0.5) x terrain_modifier x weather_modifier

### Supply Consumption (per hour, base rates)
- Ammunition: 1%, Fuel: 2%, Food: 4%, Water: 6%, Medical: 0.5%
- Combat multipliers increase rates significantly

---

## 6. Non-Requirements (Explicitly Out of Scope)

- Multi-user collaboration or concurrent sessions
- User authentication, accounts, or RBAC
- Persistent storage or database
- Real SWIFTR API integration
- Document upload or management
- Historical analysis database
- Model training or ML features
- Data export functionality
- Full CRUD operations on entities
- CI/CD pipeline

---

## 7. Technical Architecture

### Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom military theme
- **Map**: Mapbox GL JS via react-map-gl
- **State**: Zustand (client-side only)
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Deployment**: Vercel (static export)

### Data Architecture
All data is static TypeScript — no API calls, no database.
- `src/data/scenario.ts` — master scenario with all forces and positions
- `src/data/decisions.ts` — 3 pre-crafted pending decisions
- `src/data/geography.ts` — map bounds, labels, threat zones
- `src/engine/` — combat models, domain engines, what-if logic

---

## 8. Success Criteria

1. A three-star flag officer can open the URL on a laptop/tablet and immediately understand the operational picture
2. They can adjudicate 3 decisions and see meaningful, different outcomes
3. The what-if branching produces a visible "aha moment" — different decisions lead to materially different force postures
4. The entire guided flow takes 10-15 minutes
5. No technical setup, no errors, no loading spinners longer than 2 seconds
6. The aesthetic conveys military professionalism and analytical rigor
