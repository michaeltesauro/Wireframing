# CLV Dashboard Wireframe (Phase 1)

Single-page React + Tailwind wireframe for a **Customer Lifetime Value (CLV) Dashboard** focused on **historical CLV** with mocked data.

## What is included

- Low-fidelity grayscale dashboard UI
- Reusable components:
  - `FilterBar`
  - `KpiTile`
  - `Card`
  - `SectionHeader`
- Filter state + recomputation of KPIs and all section aggregates
- Mock data and helper calculations for:
  - `historical_clv_net`
  - tenure years
  - median
  - cohort grouping
  - tenure bands
  - top-20% subscriber profile
- Placeholder chart visuals built with simple div bars and an SVG line

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Notes

- This is a front-end prototype only (no backend/API).
- Export button is visual only (no functionality).
- All values update when filters change.
