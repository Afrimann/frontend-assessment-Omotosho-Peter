import { getMovies } from "@/lib/tmdb";
import { MovieListResponse } from "@/types/movie";
import MovieCard from "@/components/MovieCard";
import PaginationControls from "@/components/PaginationControls";

interface MovieResultsProps {
  page: number;
  query: string;
  genre: string;
  year: string;
  genresById: Record<number, string>;
}

export default async function MovieResults({
  page,
  query,
  genre,
  year,
  genresById,
}: MovieResultsProps) {
  const movieData: MovieListResponse = await getMovies({
    page,
    query,
    genre,
    year,
  });

  const totalResults = movieData.total_results.toLocaleString();
  const showingCount = movieData.results.length;
  const totalPages = Math.min(movieData.total_pages, 500);

  return (
    <section className="mt-10 space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Results
          </p>
          <p className="mt-2 font-display text-3xl text-slate-900">
            {totalResults}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {showingCount} on this page
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Filters
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Genre + year + keyword search for precise discovery.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            Page {movieData.page} of {totalPages}
          </p>
        </div>
      </div>

      {movieData.results.length === 0 ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center text-amber-800 shadow-sm">
          <h2 className="font-display text-2xl font-semibold">
            No results found
          </h2>
          <p className="mt-2 text-sm">
            Try a different query or clear filters to find movies.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movieData.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} genresById={genresById} />
          ))}
        </div>
      )}

      <PaginationControls
        page={movieData.page}
        totalPages={totalPages}
        query={query}
        genre={genre}
        year={year}
      />
    </section>
  );
}
