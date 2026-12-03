# Savor

**Good food for how you feel.** Savor turns a plain-language craving into a curated shortlist of nearby places. This edition stays free-first and does not require paid API keys.

## Features

- Local mood interpretation and personalized restaurant ranking.
- Location autocomplete and browser geolocation.
- Restaurant listings from OpenStreetMap via Overpass.
- A single 6 km neighborhood query per uncached search, with a secondary endpoint used only when the primary is unavailable.
- Six-hour browser caching of restaurant searches and 24-hour caching of typed location suggestions; a short in-process server cache also reduces duplicate requests.
- Google Maps and Yelp links on restaurant cards for current third-party ratings and reviews when Savor's open data source does not include them.
- List/map views, filters, favorites, shareable searches, responsive layout.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Environment variables

No API key is required. Set `SAVOR_CONTACT_EMAIL` to a contact address for the Nominatim User-Agent if you deploy publicly.

## Data quality, limits, and honest gaps

- Restaurant records come from OpenStreetMap. Completeness varies by location and community mapping.
- OpenStreetMap is not a review platform. Ratings and review counts are only shown if those fields actually exist in a returned record. Missing ratings are not fabricated and do not receive an artificial boost in ranking.
- Google Maps and Yelp links open external search results so users can view current ratings/reviews there. Savor does not scrape or copy those sites' review content.
- Phone numbers, websites, opening hours, prices, and cuisine tags may be missing. Missing details are not invented.
- Nominatim and Overpass are shared community services with fair-use policies and no uptime guarantee. Client caching and fewer requests reduce load but cannot remove provider limits or guarantee availability.
- OpenStreetMap's standard map tiles also have a usage policy. For high traffic, use a compliant tile provider or host tiles yourself.
- Food photos are editorial Unsplash images and are not represented as photos of the specific restaurant.

## Deploy

1. Push to GitHub.
2. Import the repo into Vercel.
3. Deploy with the Next.js preset.
4. Optionally set `SAVOR_CONTACT_EMAIL`.

The core app has no paid API dependency. Public community services can still throttle traffic; unlimited free production infrastructure cannot be promised.

## Architecture

- `app/api/locations`: Nominatim geocoding and reverse geocoding.
- `app/api/search`: Overpass search, normalization, hours parsing, source links, and in-process cache.
- `lib/mood.ts`: local mood interpreter.
- `lib/ranking.ts`: mood, distance, hours, price, and available rating scoring. Missing rating data is excluded rather than guessed.
- `components/SavorApp.tsx`: search, client-side caches, filters, favorites, and review links.
- `components/MapView.tsx`: Leaflet map.

## Current limitations

Savor intentionally avoids paid Google Places/Yelp API integrations and does not claim to have a universal rating/review feed. Review links are the free, compliant fallback. A future provider integration can show ratings directly in Savor, but it would require a provider account, an API key, and adherence to that provider's quota and data-use terms.
