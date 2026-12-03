# Savor

**Good food for how you feel.** Savor turns a plain-language craving into a curated shortlist of nearby places. This version is intentionally free-first: it uses OpenStreetMap, Nominatim, Overpass, Leaflet, and browser storage. No paid API key is required.

## Features

- Mood-to-food interpretation with a local rules engine (no LLM key or usage charges).
- Location autocomplete for cities, neighborhoods, and postal codes, plus browser geolocation.
- Real mapped food businesses from OpenStreetMap's Overpass API.
- Mood-fit explanations, relevance ranking, distance, opening-hours interpretation where OSM hours exist.
- List and interactive map views, filters, sorting, saved favorites, and shareable URL searches.
- Responsive editorial UI with lazy-loaded food photography and loading/error/empty states.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

There are no required API keys. `.env.example` contains one optional variable:

- `SAVOR_CONTACT_EMAIL`: contact address included in the Nominatim User-Agent. Set this if you deploy publicly.

## Data notes and fair use

- Restaurant listings come from OpenStreetMap. Coverage varies by area and depends on community mapping.
- Ratings, review counts, menu data, and phone numbers are not consistently present in OpenStreetMap. Savor does not fabricate them; missing details are shown as unavailable or omitted.
- Opening status is inferred from `opening_hours` when the OSM tag is present. It is unknown when hours are missing or too complex to parse. The current edition interprets simple hours in the browser's local time zone.
- Nominatim's public geocoder has a strict usage policy. Autocomplete is debounced and results are cached by Next.js, but a production-scale deployment should use a compliant hosted geocoder or self-hosted instance.
- Overpass is a shared community service, not an SLA-backed commercial API. The app tries a secondary public instance when the primary is unavailable. Respect rate limits and consider hosting your own instance for sustained traffic.
- Food photography is editorial imagery from Unsplash, not a claim that the image depicts the specific restaurant.
- Map tiles and geocoding are provided by their respective community services. Follow their attribution and usage policies.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Select the Next.js framework preset.
4. Add `SAVOR_CONTACT_EMAIL` as an optional environment variable.
5. Deploy. No database setup or paid key is required for the core experience.

## Architecture

- `app/api/locations`: Nominatim autocomplete and reverse geocoding.
- `app/api/search`: Overpass restaurant lookup, multi-cell area sampling, caching, and normalized place data.
- `lib/mood.ts`: deterministic mood interpreter and fit explanations.
- `lib/ranking.ts`: scoring helper for mood, quality, popularity, distance, price, and open status.
- `components/SavorApp.tsx`: search, filters, favorites, URL sharing, and result experience.
- `components/MapView.tsx`: Leaflet map and synchronized restaurant pins/cards.

## Current limitations

This free-first edition deliberately avoids paid Google Places/Yelp and LLM dependencies. As a result, live ratings, review counts, rich menu matching, and reliable business-specific photos are not universally available. The app surfaces missing data honestly. Editable mood tags are included in local ranking weights. A richer data provider can add deeper menu and review matching when a budget is available.
