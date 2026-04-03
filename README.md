# Content Explorer (TMDB)

## Choice

- Public API: The Movie Database (TMDB) - https://developer.themoviedb.org/docs
- Reason: rich metadata, images, search/filter capability, wide interest.

## Setup

1. Copy and set `TMDB_API_KEY` (or `API_READ_ACCESS_TOKEN`) in `.env` or `.env.local`:
   - `TMDB_API_KEY=your_tmdb_api_key`
2. Install dependencies:
   - `npm install`
3. Run app:
   - `npm run dev`

## Implemented Requirements

- F-1 Listing page
- SSR with `app/page.tsx`, `getMovies` from `lib/tmdb.ts`
- 20+ items, responsive grid, pagination
- each card includes title, image with fallback, metadata (release date+rating+votes)
- F-2 Detail page
- Dynamic route `app/movies/[id]/page.tsx`
- Server data fetch with `getMovieDetails`
- `generateMetadata` exports title, description, og:image
- Breadcrumb back to listing
- F-3 Search & Filter
- Client-controlled search with 400ms debounce
- Genre and year filter
- URL-driven state shareable in query params
- F-4 Loading/Error/Empty
- top-level and route-level skeletons in `loading.tsx`
- error boundaries in `error.tsx`
- empty UI when no results

## Architecture

- Next.js 16 App Router, TypeScript strict mode
- Tailwind CSS for responsive layout
- API layer in `lib/tmdb.ts` and client fetch helpers in `lib/tmdb-client.ts`
- Shared types in `types/movie.ts`
- No UI libraries; own components under `components/`
- TanStack React Query used for client-side genre caching via `app/api/genres`

## Pagination decision

- Chose pagination for stable deep-linking with page numbers and consistent metrics across requests.

## Testing

- Added tests using Vitest + React Testing Library in `tests/` (see `tests/MovieCard.test.tsx` and `tests/lib.test.ts`).
- You can run `npm test -- <test-file>` to run a single test file.

## B-1 Cloudflare Workers Edge Caching (OpenNext)

- OpenNext adapter setup uses `open-next.config.ts` and `wrangler.jsonc`.
- The listing page (`/`) is cached at the edge with the Workers Cache API (`caches.default`) in `custom-worker.ts`, which also adds `x-cache-status: HIT|MISS` for easy verification.
- Static assets are cached via `public/_headers` (immutable `_next/static` caching).
- Update `wrangler.jsonc` to match your R2 bucket name (binding `NEXT_INC_CACHE_R2_BUCKET`) or comment it out if you do not enable the Incremental Cache.

### Next.js fetch cache semantics mapping (Next.js -> OpenNext on Workers)

- Next.js `fetch` can opt into the Data Cache via `cache: "force-cache"` and use `next.revalidate` for time-based revalidation.
- The OpenNext Cloudflare adapter implements Next.js caching using an Incremental Cache plus revalidation plumbing (queue + tag cache) on the Workers runtime (R2/KV backed).
- In this app, TMDB fetches in `lib/tmdb.ts` use `cache: "force-cache"`; under OpenNext, those responses are stored in the Incremental Cache. If you switch to `next: { revalidate: 3600 }`, OpenNext will revalidate on that interval using the Workers cache backend.

### Verify edge caching

- `curl -I "https://<your-domain>/?page=1"` should show `x-cache-status: MISS` on the first request and `HIT` on subsequent requests.

## B-2 React 18 Streaming with Suspense

- The movie list fetch is performed in a server component (`components/MovieResults.tsx`) wrapped in a `<Suspense>` boundary with `components/MovieResultsFallback.tsx` as a meaningful skeleton fallback.

## B-3 Accessibility Audit

- Recommended commands (after `npm run dev`):
- `npx lighthouse http://localhost:3000 --only-categories=accessibility --chrome-flags="--headless"`
- `npx @axe-core/cli http://localhost:3000`
- Fixes already in place: labeled form controls, descriptive `alt` text for images, focus styles, semantic headings, and breadcrumb navigation.
- Record your final scores and any remaining issues here after running the audit.

## Notes

- This code requires a valid TMDB key in environment variables.
- If no poster/backdrop, placeholder images are used.
