# Content Explorer (TMDB)

## Choice

- Public API: The Movie Database (TMDB) - https://developer.themoviedb.org/docs
- Reason: rich metadata, images, search/filter capability, wide interest.

## Setup (5 Commands)

```bash
git clone <repo-url>
cd <repo-folder>
cp .env.example .env.local
npm install
npm run dev
```

Then set either `TMDB_API_KEY` or `API_READ_ACCESS_TOKEN` in `.env.local`.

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

## Architecture Decisions

- Server Components for the listing and detail data fetch to keep data fetching on the server.
- Client Components for search/filter UI so URL params update without full reloads.
- API logic isolated in `lib/` and shared types in `types/` to avoid business logic in JSX.

## Performance Optimizations

- TMDB fetches use `cache: "force-cache"` in `lib/tmdb.ts` to leverage Next.js Data Cache.
- Pagination limits payload size and keeps navigation deterministic.
- Image lazy-loading and decoding hints in `components/ImageWithFallback.tsx`.
- Streaming the listing results behind a `<Suspense>` boundary for quicker time-to-first-render.

## Pagination decision

- Chose pagination for stable deep-linking with page numbers and consistent metrics across requests.

## Hosting Choice

Cloudflare Workers was preferred to match production, but I opted to keep this submission on Vercel. The reason is practical: the project focuses on core App Router, data fetching, and UI requirements, and my local/CI environment does not have the required Wrangler/Workers credentials and R2 setup for OpenNext. Vercel is the reference platform for Next.js and gives a reliable, low-friction deployment path that keeps the focus on application architecture and features rather than infrastructure.

## Testing

- Added tests using Vitest + React Testing Library in `tests/` (see `tests/MovieCard.test.tsx` and `tests/lib.test.ts`).
- You can run `npm test -- <test-file>` to run a single test file.

## Bonus Tasks Attempted & Verification

- B-2 React 18 Streaming with Suspense: the movie list fetch lives in `components/MovieResults.tsx` and is wrapped in `<Suspense>` in `app/page.tsx`. Verify by throttling network and observing the skeleton fallback (`components/MovieResultsFallback.tsx`) while streaming loads.
- B-3 Accessibility Audit: run `npx lighthouse http://localhost:3000 --only-categories=accessibility --chrome-flags="--headless"` and `npx @axe-core/cli http://localhost:3000`. Fixes already in place include labeled inputs, descriptive `alt` text, focus styles, semantic headings, and breadcrumb navigation. Record final scores here after running.
- B-1 Cloudflare Workers Edge Caching: not attempted in this submission.

## Trade-offs and Known Limitations

- TMDB rate limits and missing images are handled with placeholders, but image availability varies by region.
- No edge caching deployment (Cloudflare Workers) due to environment setup constraints.
- Accessibility audit commands are documented but results are not recorded yet.
- Tests cover key UI but do not cover all components or API edge cases.

## Next (2 Hours)

If I had another two hours, I would finish the accessibility audit and address any remaining issues, then expand tests to cover the search/filter flow and pagination edge cases. I would also add a small “recently viewed” or “favorites” UX feature to deepen the exploration experience without adding a new backend dependency.

## Notes

- This code requires a valid TMDB key in environment variables.
- If no poster/backdrop, placeholder images are used.
