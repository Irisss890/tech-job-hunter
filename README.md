<p align="center">
  <img src="./assets/readme/hero-banner.svg" width="100%" alt="Tech Job Hunter &amp; Career Base — 540+ multi-region AI, ML, and Data roles across India, Germany, and Global hubs" />
</p>

<p align="center">
  <a href="https://tech-job-hunter-umber.vercel.app"><img src="https://img.shields.io/badge/Live%20App-Vercel%20Production-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live on Vercel" /></a>
  <a href="#-quick-start--local-setup"><img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19.2" /></a>
  <a href="#-quick-start--local-setup"><img src="https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8.2" /></a>
  <a href="#-quick-start--local-setup"><img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 6.0" /></a>
  <a href="#-core-algorithms--engineering"><img src="https://img.shields.io/badge/Roles-540%20Active-06B6D4?style=for-the-badge" alt="540 Active Roles" /></a>
  <a href="#1-internship-calibrated-getting-in-chance-algorithm"><img src="https://img.shields.io/badge/Scoring-Internship%20Calibrated-10B981?style=for-the-badge" alt="Internship Calibrated Scoring" /></a>
</p>

**Tech Job Hunter & Career Base** is an internship-calibrated job discovery workspace tracking **540 active roles** across **India Hubs (270)**, **Germany / Europe (260)**, and **International Global (10)** hubs — letting candidates choose any region or city (`Bengaluru`, `Hyderabad`, `Pune`, `Delhi NCR`, `Mumbai`, `Chennai`, `Munich`, `Berlin`, `Stuttgart`, `Frankfurt`, `Remote`, and more) across **Prompt Engineer**, **Agentic AI**, **AI Engineer**, **ML Engineer**, **Data Analyst**, **Data Engineer**, and **MNC Apprenticeships**.

---

## Live Application Screenshots

### 1. Global Dashboard & Skill-Calibrated Match Grid

Explore all **540 opportunities** immediately, toggle your core skills (`Python`, `Prompt Engineering`, `PyTorch / AI Agents`, `Agentic AI`, `SQL & Analytics`, `Data Engineering / ETL`, `React / Frontend`, `Cloud`), and rank every role dynamically by **Getting-In Chance (%)**.

<p align="center">
  <img src="./assets/readme/screenshot-dashboard-overview.png" width="100%" alt="Tech Job Hunter dashboard showing 540 active opportunities across India, Germany, and Global hubs with city location picker and role badges" />
</p>

### 2. Choose Your Region & Exact City Location

Switch regional scope (`All Opportunities`, `India Hubs`, `Germany`, `International`) and narrow down immediately with the dynamic **City / Location** dropdown, which populates matching cities and live counts from the active region.

<p align="center">
  <img src="./assets/readme/screenshot-location-picker.png" width="100%" alt="Region and Location Picker filtering India Hubs to Bengaluru with 33 matching opportunities and company scale counts" />
</p>

### 3. Adaptive Direct Apply Portal & Cold Email Generator

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Direct Application Portal Modal</strong><br />
      Resolves the employer's official careers page and dynamically synthesizes location-aware searches across StepStone / Naukri / Glassdoor, Indeed (IN/DE/Global), Google Jobs, and LinkedIn Jobs.
      <br /><br />
      <img src="./assets/readme/screenshot-direct-apply-modal.png" width="100%" alt="Direct Application Portal modal for Zalando Tech in Frankfurt with StepStone Germany, Indeed, Google Jobs, and LinkedIn links" />
    </td>
    <td width="50%" valign="top">
      <strong>Tailored HR Cold Email Generator</strong><br />
      Slide-out drawer pre-populated with targeted HR addresses, role-specific subject lines, reusable internship-aligned templates, 1-click copy controls, and a <code>mailto:</code> launcher.
      <br /><br />
      <img src="./assets/readme/screenshot-cold-mail-drawer.png" width="100%" alt="Cold Email Generator drawer open for Siemens AG with Engineering Hiring Manager contact, copyable subject/body, and Launch Email App button" />
    </td>
  </tr>
</table>

---

## System Architecture

<p align="center">
  <img src="./assets/readme/architecture-diagram.svg" width="100%" alt="Five-stage architecture diagram showing Multi-Region Dataset Engine, Region and City Filter Engine, Chance Scoring Engine, Adaptive Portal Dispatcher, and Google Sheets CSV Exporter" />
</p>

All discovery, city filtering, probability scoring, URL synthesis, cold-mail composition, and CSV generation execute **100% client-side** in React with zero backend latency.

---

## Core Algorithms & Engineering

<p align="center">
  <img src="./assets/readme/algorithms-diagram.svg" width="100%" alt="Algorithm breakdown diagram showing the Internship-Calibrated Chance Score formula and 6-Stage Location-Aware Filter & URL Synthesizer" />
</p>

### 1. Internship-Calibrated Getting-In Chance Algorithm

Implemented in [`src/utils/chanceCalculator.ts`](./src/utils/chanceCalculator.ts) (`calculateChance`), each listing is scored dynamically against the user's toggled `selectedSkills` array:

1. **Base Selectivity Anchor ($s_0$):** Derived from each role's base selectivity (`baseChance`), with a `+6` regional readiness adjustment for India and Germany listings (`Math.min(98, Math.max(50, baseChance + 6))`).
2. **Role-Level Calibration Boost ($\Delta_{\text{role}}$):** Adds **`+8`** when `listing.roleType` is `'Apprenticeship'` or `'Internship'`, prioritizing early-career entry paths.
3. **Specialization-to-Skill Alignment Bonus ($\Delta_{\text{skill}}$):**
   - **Prompt Engineer** (`+12`): matches `Prompt Engineering`, `Agentic AI`, or `Python`
   - **Agentic AI** (`+12`): matches `Agentic AI`, `PyTorch / AI Agents`, `Prompt Engineering`, or `Python`
   - **AI Engineer** (`+12`): matches `PyTorch / AI Agents`, `Prompt Engineering`, or `Python`
   - **Data Analyst / Data Analytics** (`+12`): matches `SQL & Analytics` or `Python`
   - **ML Engineer / Machine Learning** (`+10`): matches `PyTorch / AI Agents` or `Python`
   - **Data Engineer** (`+10`): matches `Data Engineering / ETL`, `SQL & Analytics`, or `Python`
   - **Cloud & DevOps** (`+10`): matches `Cloud`
   - **Software Engineering** (`+8`): matches `React / Frontend` or `Python`
4. **Probability Clamping & Tier Classification:**

$$\text{finalScore} = \min\!\Big(98,\ \max\!\big(40,\ \text{round}(s_0 + \Delta_{\text{role}} + \Delta_{\text{skill}})\big)\Big)$$

| Score Range | Tier | Badge State | Interpretation |
| --- | --- | --- | --- |
| `75% – 98%` | **High** | Green (`chance-high`) | Strong internship & skill alignment |
| `55% – 74%` | **Moderate** | Amber (`chance-moderate`) | Competitive role; apply with tailored proof |
| `40% – 54%` | **Reach** | Red (`chance-reach`) | Selective / experience-heavy stretch role |

---

### 2. Single-Pass $O(N)$ Histogram Counter & 6-Stage Location Filter

Implemented in [`src/App.tsx`](./src/App.tsx) via two memoized `useMemo` hooks (`N = 540`):

1. **Dynamic City Extraction (`availableLocations`):** Collects every distinct city string inside the active region scope alongside its exact listing count, sorted alphabetically (`localeCompare`). Switching regions automatically invokes `handleSelectRegion`, resetting `activeLocation` to `'All'` so stale cities never produce empty false-negatives.
2. **6-Stage Filter Pipeline (`filteredListings`):**
   - **Stage 1 — Regional Scope:** `'All'` (`540`) | `'National'` (`isIndiaRole`, `270`) | `'Germany'` (`isGermanyRole`, `260`) | `'International'` (`10`).
   - **Stage 2 — Chosen City / Location:** Exact match against `activeLocation` (unless `'All'`).
   - **Stage 3 — Company Scale:** `'MNC / Enterprise'`, `'OG Startup'`, or `'Growth Tech'`.
   - **Stage 4 — Industry Category:** Matches one of `Tech & IT`, `Automobile & Mobility`, `Marketing & AdTech`, `MNC Apprenticeships`, or `FinTech & Banking`.
   - **Stage 5 — Track & Apply Mode (with Alias Unification):** Selecting **`ML Engineer`** matches `'ML Engineer'` and `'Machine Learning'`; selecting **`Data Analyst`** matches `'Data Analyst'` and `'Data Analytics'`. Also supports `'Direct Apply'` and `'Cold Mail'` mode toggles.
   - **Stage 6 — Multi-Field Search:** Case-insensitive substring matching across `company`, `companyType`, `roleTitle`, `specialization`, `location`, and `industry`.

---

### 3. Deterministic Multi-Region Dataset Synthesizer

Implemented in [`src/data/jobDataset.ts`](./src/data/jobDataset.ts):

- Iterates `15` cycles across `42` companies in `5` industries (`capped at 540`) using modular indexing `(idCounter + cycle) % length` across `9` role templates (`Prompt Engineer`, `Agentic AI` Direct + Cold Mail, `AI Engineer`, `ML Engineer` Direct + Cold Mail, `Data Analyst`, `Data Engineer`, and `Software Engineering`).
- Assigns region-matched locations (`8` Indian hubs, `9` German hubs, `4` Global hubs), local currency compensation bands (`₹ / mo`, `€ / mo`, `$ / mo`), official careers portals (`getOfficialCareersUrl`), and neutral reusable outreach templates.

---

### 4. Adaptive Regional Portal & Search Synthesizer

Implemented in [`src/components/DirectApplyModal.tsx`](./src/components/DirectApplyModal.tsx):

- **City Token Extraction:** Extracts `cityToken` cleanly via `cleanLoc.split(/[,(]/)[0].trim()`.
- **Role Slugification:** Converts `roleTitle` to URL-safe kebab-case (`replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')`).
- **Regional Board Routing:**
  - **India roles:** Routes backup search to **Naukri** (`?k=...&l=${cityToken}&experience=0`) + **Indeed India** (`https://in.indeed.com/jobs`).
  - **Germany roles:** Routes backup search to **StepStone Germany** (`https://www.stepstone.de/jobs/${roleSlug}`) + **Indeed Germany** (`https://de.indeed.com/jobs`).
  - **Global roles:** Routes backup search to **Glassdoor Global** + **Indeed Global**.
  - Every listing also builds encoded **Google Jobs** and **LinkedIn Jobs** queries scoped to `listing.location`.

---

### 5. Comparator Sorting & RFC 4180 Google Sheets Export

- **Dynamic Column Sorting ([`src/components/SpreadsheetGrid.tsx`](./src/components/SpreadsheetGrid.tsx)):** Sorts on static fields or computed `calculateChance(row, selectedSkills).score`, supporting `25`, `50`, `100`, or `All 500+` page sizes.
- **CSV Export ([`src/utils/csvExporter.ts`](./src/utils/csvExporter.ts)):** Serializes filtered rows into a 14-column RFC 4180 CSV via `Papa.unparse()` and triggers a client-side UTF-8 `Blob` download (`tech_job_hunter_500plus_export_YYYY-MM-DD.csv`).

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| UI Framework | React | `19.2.8` | Component state & memoized filtering |
| Language | TypeScript | `~6.0.2` | Strict typing for job schemas & scoring |
| Build Tool | Vite | `8.2.2` | Fast HMR dev server & production bundler |
| Icons | Lucide React | `1.41.0` | Crisp UI & role-track iconography |
| CSV Engine | PapaParse | `5.7.0` | RFC 4180 spreadsheet CSV serialization |
| Linter | Oxlint | `1.79.0` | Static checks (`npm run lint`) |
| Hosting | Vercel | Production | Live at `tech-job-hunter-umber.vercel.app` |

---

## Quick Start & Local Setup

### Prerequisites

- **Node.js** v20+
- **npm** v10+

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Type-Check, Lint & Production Build

```bash
# Run linter
npm run lint

# Type-check with tsc and create production bundle in dist/
npm run build

# Preview production bundle locally
npm run preview
```

---

## Repository Structure

```text
tech-job-hunter/
├── assets/
│   └── readme/
│       ├── hero-banner.svg                   # GitHub-safe SVG hero with regional & track proof
│       ├── architecture-diagram.svg          # 5-stage system architecture SVG
│       ├── algorithms-diagram.svg            # Chance scoring & location filter pipeline SVG
│       ├── screenshot-dashboard-overview.png # Live UI: Global 540-role overview & filters
│       ├── screenshot-location-picker.png    # Live UI: Region & City/Location picker in action
│       ├── screenshot-direct-apply-modal.png # Live UI: Adaptive Direct Application Portal modal
│       └── screenshot-cold-mail-drawer.png   # Live UI: Reusable Tailored Cold Email drawer
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── CandidateProfile.tsx              # Core skill toggle bar (8 skills)
│   │   ├── CategoryTabs.tsx                  # Region cards, City/Location dropdown, scale & 6 role chips
│   │   ├── ColdMailDrawer.tsx                # Slide-out HR cold email copy + mailto drawer
│   │   ├── DirectApplyModal.tsx              # Official portal + region/city-aware backup board searches
│   │   ├── Header.tsx                        # Top database metrics & Internship Background badge
│   │   ├── HuntControlPanel.tsx              # Hunt trigger, 6-field search input, CSV export button
│   │   └── SpreadsheetGrid.tsx               # Multi-column sortable & paginated job table
│   ├── data/
│   │   └── jobDataset.ts                     # 540-role deterministic multi-region opportunity dataset
│   ├── types/
│   │   └── job.ts                            # IndustryCategory, Specialization & JobListing schemas
│   ├── utils/
│   │   ├── chanceCalculator.ts               # Internship-calibrated match scoring algorithm
│   │   └── csvExporter.ts                    # 14-column PapaParse RFC 4180 CSV exporter
│   ├── App.tsx                               # O(N) histogram counter & 6-stage location filter assembly
│   ├── index.css                             # Glassmorphism & role-color design tokens
│   └── main.tsx                              # React 19 entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

<p align="center">
  <sub>Live at <a href="https://tech-job-hunter-umber.vercel.app">tech-job-hunter-umber.vercel.app</a> · Choose any region or city and filter by skills.</sub>
</p>
