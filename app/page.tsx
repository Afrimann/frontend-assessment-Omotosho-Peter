import { Suspense } from "react";
import { getGenres } from "@/lib/tmdb";
import Breadcrumb from "@/components/Breadcrumb";
import SearchFilters from "@/components/SearchFilters";
import MovieResults from "@/components/MovieResults";
import MovieResultsFallback from "@/components/MovieResultsFallback";
import { Genre } from "@/types/movie";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: PageProps) {
  const searchParamsResolved = await searchParams;
  const page = Number(searchParamsResolved?.page ?? 1);
  const query = (searchParamsResolved?.query as string) ?? "";
  const genre = (searchParamsResolved?.genre as string) ?? "";
  const year = (searchParamsResolved?.year as string) ?? "";

  const genres: Genre[] = await getGenres();

  const genresById = Object.fromEntries(genres.map((g) => [g.id, g.name]));

  return (
    <main className="mx-auto max-w-6xl py-10 lg:py-14">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,61,95,0.12),_transparent_60%)]" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.4fr,0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
              Content Explorer
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold text-slate-900 md:text-5xl">
              Discover standout films with TMDB
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-600 md:text-base">
              Explore curated movies, filter by genre and year, and jump into
              rich detail pages. All powered by the TMDB API.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                Popularity sorted
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                Fast search
              </span>
              <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                TMDB imagery
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-10">
        <Breadcrumb title="Listing" />
        <SearchFilters
          initialGenres={genres}
          initialSearch={query}
          initialGenre={genre}
          initialYear={year}
        />
      </div>

      <Suspense fallback={<MovieResultsFallback />}>
        <MovieResults
          page={page}
          query={query}
          genre={genre}
          year={year}
          genresById={genresById}
        />
      </Suspense>
    </main>
  );
}
