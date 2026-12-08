# VrikshaGuard India: web app

A Next.js 15 app for a pan-India, ward-level urban-tree transparency portal: **India → State → City → Zone → Ward**.
It's built as a civic tool that can be pitched to municipal corporations and forest departments, with public opinion on every proposal.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (~690 static pages)
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → import the repo**. Framework preset: Next.js. No environment variables are needed yet.
3. Deploy. Every page is statically generated, so it runs on the free tier.

## What's real vs. sample

| Data | Status | Where |
|---|---|---|
| 36 state/UT boundaries | Real (DataMeet, MIT) | `public/geo/india-states.json` |
| Ward boundaries: Mumbai (24), Pune (58), Delhi (289), Bengaluru (243) | Real (DataMeet, CC BY 4.0) | `public/geo/*.json` |
| State tree laws & portals | From SOW research, **needs legal review**, some flagged | `src/data/states.ts` |
| Notices, votes, removal requests, transplants, complaints, canopy, AQI | **Sample** (seeded per ward, labelled on every screen) | `src/lib/sample.ts` |

Delhi's wards pre-date the 2022 MCD merger, and Bengaluru's pre-date the 2025 Greater Bengaluru Authority reorganisation. Both need current maps from the corporations. See `/transparency` in the app.

## Project layout

```
src/
  app/                    pages (App Router)
    page.tsx              India map + search + feed
    state/[slug]/         state: law, portals, cities
    city/[city]/          city: ward map coloured by zone
    city/[city]/zone/[zone]/
    city/[city]/ward/[ward]/   notices, opinion, objections, removal requests, transplant ledger, drives, complaints
    notices/ laws/ have-your-say/ for-government/ transparency/
  components/             GeoMap (Leaflet), OpinionWidget, ObjectionLetter, ReportCutting, …
  data/states.ts          state/UT laws, portals, verification flags
  data/cities.ts          city config (civic body, zone/ward labels, boundary source & caveats)
  lib/geo.ts              reads ward GeoJSON → wards & zones
  lib/sample.ts           SAMPLE data generator; replace function by function with real feeds
  lib/opinionStore.ts     votes/comments (browser-only now; swap for an API + DB)
```

## Turning sample into real data (suggested order)

1. **Notices:** a scheduled scraper (Python + Playwright) for BMC, PMC, Delhi DPTA and Bengaluru portals → OCR → LLM JSON extraction → Postgres/PostGIS. Replace `allNotices()` with a DB query, and always store the link to the original PDF.
2. **Public opinion:** an API route + Vercel Postgres or Supabase, with phone-OTP verification (one person, one vote per notice) and comment moderation.
3. **Canopy & AQI:** Sentinel-2 NDVI per ward via Google Earth Engine (yearly batch); CPCB / OpenAQ nearest-station AQI.
4. **More cities:** add a GeoJSON to `public/geo/` with `id, name, code, zone` properties and an entry in `src/data/cities.ts`. DataMeet already has Chennai, Hyderabad, Kolkata, Ahmedabad, Jaipur, Lucknow and more.
5. **Hindi / regional languages:** add `next-intl`.

## Rebuilding the map files

The GeoJSON in `public/geo/` was simplified with `mapshaper` from the DataMeet sources (state shapefile `datameet/maps/States/Admin2.shp`; wards from `datameet/Municipal_Spatial_Data`). Mumbai zones follow BMC's 7 zones; Pune prabhags were assigned to ward offices by where they sit on the map.
