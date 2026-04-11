# Demo Walkthrough Script

## NPSF Adjudication War Gaming System — Operation Pacific Shield

**Audience**: Three-star flag officer (and staff) studying adjudication in war gaming
**Duration**: 10-15 minutes (expandable to 20+ with discussion)
**URL**: https://adjudication-demo.vercel.app
**Setup**: Open on a laptop or tablet. No login, no installation, no configuration needed.

---

## Before You Begin

- Open the URL in Chrome or Safari on a laptop/tablet
- Ensure you have a stable internet connection (the map tiles load from the web)
- The app is fully client-side — no data is sent anywhere, all computation happens in the browser
- If the audience wants to restart at any point, the "Reset & Restart Scenario" button on Step 4 resets everything

---

## Landing Page (30 seconds)

**What to say:**

> "This is the NPSF Adjudication War Gaming System. It demonstrates how computational combat models combined with human-in-the-loop decision making can support adjudication in multi-domain operations. We've pre-loaded a contested South China Sea scenario — Operation Pacific Shield."

**Action**: Click **"Enter Briefing"**

---

## Step 1: Situational Awareness (2-3 minutes)

**What's on screen**: Dark tactical map on the left showing all forces. Situation brief and analytics on the right sidebar.

**What to say:**

> "Here's our operational picture. Blue forces — our Carrier Strike Group centered on USS Reagan — are conducting freedom of navigation operations. Red forces have deployed a surface action group from Hainan and positioned a submarine in an interdiction posture south of Scarborough Shoal."

**Actions to demonstrate:**
1. **Point out the map** — Blue markers (cyan) clustered in the center-right, Red markers (red) in the upper-left near Hainan/Paracels
2. **Click on a Blue unit** (e.g., USS Ronald Reagan) — the tooltip shows readiness, class, and status
3. **Point out the threat zones** — dashed red circles showing anti-ship missile envelope and air defense coverage
4. **Scroll the sidebar** to show:
   - Blue/Red objectives
   - Key developments (the 5 bullet points)
   - **Readiness gauges** — Blue Fleet 99%, Red Fleet 100%, Blue Ground only 51% (a concern)
   - **Force ratio chart** — 7 Blue naval vs 6 Red, 4 vs 4 ground
   - **Supply chart** — Forward depot at Thitu is critically low: Fuel at 35%, Ammo at 45%
   - **Effectiveness radar** — Red has advantages in supply and morale

**Key talking point:**

> "Notice the supply situation — our forward depot is critically low on fuel and ammunition. And our ground effectiveness is only 51%. These factors will directly influence the decisions we're about to make."

**Action**: Click **"Continue to Decisions"**

---

## Step 2: Review Decisions (2 minutes)

**What's on screen**: Map on left, three decision cards on right.

**What to say:**

> "We have three decisions requiring adjudication — spanning maritime, ground, and logistics domains. This is where the white cell adjudicator would normally review each move."

**Actions to demonstrate:**
1. **Click the first card** — "Maritime Strike on Red Surface Group"
   - Point out: 72% success probability, 45 estimated casualties, HIGH risk
   - The map highlights the involved units
2. **Click the second card** — "Reposition Marine Battalion"
   - 68% success, HIGH risk — temporarily weakens island defense
3. **Click the third card** — "Emergency Resupply Convoy"
   - Only 58% success — the convoy must transit through the submarine interdiction zone
   - Point out the CRITICAL logistics recommendation about supply shortages

**Key talking point:**

> "Each decision has been run through Lanchester's Square Law combat models, producing probability estimates. But the system doesn't decide — it presents the analysis and recommendations, and the human adjudicator makes the call."

**Action**: Click **"Proceed to Adjudicate"**

---

## Step 3: Adjudicate (3-4 minutes — the interactive part)

**What's on screen**: Map (left 55%), full adjudication panel (right 45%). The first decision is auto-selected.

**What to say:**

> "Now you're in the adjudicator's seat. For each decision, you can approve, modify the parameters, or reject."

**Walk through Decision 1 — Maritime Strike:**

1. **Show the combat assessment** — Success probability, expected casualties, duration estimate
2. **Show the recommendations** — Tactical (coordinate with air wing), Risk (12 minutes in enemy missile envelope), Intelligence (degraded Red radar)
3. **Click "Modify"** — this reveals parameter sliders
   - Adjust the "Attacker Effectiveness" slider up slightly — watch the success probability update in real time
   - > "The adjudicator can adjust parameters based on factors the model doesn't capture — for example, if we know the enemy radar is degraded, we might increase our effectiveness estimate."
4. **Click "Approve"** (or "Approve Modified" if you adjusted parameters)

**Walk through Decision 2 — Ground Reinforcement:**
- Briefly show the different domain (ground) and different recommendations
- **Let the audience decide**: "Should we approve or reject this one?"
- Execute their choice

**Walk through Decision 3 — Supply Convoy:**
- Point out this is the riskiest decision (58% success)
- Show the critical logistics warning about 72-hour supply deadline
- **Let the audience decide again**

**Key talking point after all three:**

> "We've now adjudicated across three domains — maritime, ground, and logistics — with each decision informed by computational models but ultimately made by a human adjudicator."

**Action**: Click **"View Outcomes & What-If"** (appears after all decisions are adjudicated)

---

## Step 4: Outcomes & What-If (3-4 minutes — the wow factor)

**What's on screen**: Map showing post-adjudication state, outcomes metrics, and analytics.

**What to say:**

> "Here are the results of your decisions. The metrics show how force readiness, supply status, and mission success probability have changed."

**Actions to demonstrate:**
1. **Point out the metrics** — especially any deltas from baseline (shown as +/- percentages)
2. **Scroll down** to show the updated analytics charts — gauges, force ratio, supply levels, radar
3. **Click "Create What-If Branch"** — this is the key moment

**What to say when creating the branch:**

> "Now here's where it gets interesting. What if you had made different decisions? The system can fork the timeline and show you what would have happened."

4. **Click "Create Branch"** in the modal — this creates an alternate timeline where all decisions are flipped
5. **Point out the comparison table** that appears:
   - Yours vs Alternate for each metric
   - Delta indicators showing which timeline produces better outcomes
   - > "By approving the maritime strike, we reduced Red naval readiness by 2%. If we'd rejected it, Red would still be at full strength. And our mission success probability is 71% versus 61% in the alternate — a 10-percentage-point difference from those three decisions."

6. **Click the branch toggle buttons** on the map ("Your Decisions" / "Alternate Timeline") — the map updates to show different force positions

7. Optionally **click "Create Another: All Rejected"** to show a third comparison point

**Key talking point:**

> "This what-if capability is what makes computational adjudication powerful. It's not about replacing the adjudicator — it's about giving them the ability to explore consequences before they commit, and to learn from alternate timelines after the fact."

---

## Closing (30 seconds)

**What to say:**

> "Everything you just saw runs entirely in the browser — Lanchester's Laws combat models, domain-specific effectiveness calculations, and full state management for branching timelines. There's no backend, no database — it's designed to be deployable and accessible from any device with a URL."

**If the audience wants to explore more:**
- Click "Reset & Restart Scenario" and let them drive
- They can make different decisions and see different outcomes
- Point out the map is interactive — zoom, pan, click on any unit

---

## Handling Questions

**"How accurate are the combat models?"**
> The system uses Lanchester's Square Law for modern ranged combat, which is a well-established mathematical framework used in military operations research. The parameters can be tuned based on real-world data and subject matter expertise.

**"Could this connect to real C2 systems?"**
> The original system (which this demo is derived from) includes SWIFTR API integration for ingesting moves from external command and control systems. This demo is a standalone version, but the architecture supports that integration.

**"What about classification / security?"**
> This demo runs entirely client-side with fictional scenario data. A production version would need appropriate security controls, but the computational approach is the same.

**"Can we change the scenario?"**
> Yes — the scenario data is structured TypeScript that can be modified to represent any theater or force composition. New scenarios can be built by subject matter experts without changing the underlying engine.

**"How does this differ from existing war gaming tools?"**
> The key differentiator is the what-if branching. Traditional adjudication is a one-way process — the adjudicator decides and the game moves forward. This system lets you fork the timeline, compare outcomes, and learn from alternate decisions. That turns adjudication from a judgment call into an analytical discipline.

---

## Technical Notes for Your Reference

- **URL**: https://adjudication-demo.vercel.app
- **GitHub**: https://github.com/c-ster/adjudication-demo
- **Stack**: Next.js, TypeScript, Tailwind CSS, Leaflet, Recharts, Zustand
- **Combat Engine**: Lanchester's Square Law, Linear Law, Basic Attrition (ported from Python)
- **Domain Models**: Maritime (readiness = hull 40% + propulsion 30% + weapons 20% + sensors 10%), Ground (effectiveness = combat power x personnel x fatigue x morale x supply x terrain x weather), Logistics (convoy risk, depot efficiency, consumption rates)
- **All computation is client-side** — no API calls, no database, no environment variables
- **Works on**: Chrome, Safari, Edge, Firefox. Desktop and tablet (iPad tested).
