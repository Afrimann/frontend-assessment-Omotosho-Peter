import Link from "next/link";
import { Movie } from "@/types/movie";
import { getImageUrl } from "@/lib/tmdb";
import ImageWithFallback from "./ImageWithFallback";

interface MovieCardProps {
  movie: Movie;
  genresById: Record<number, string>;
}

export default function MovieCard({ movie, genresById }: MovieCardProps) {
  const poster = getImageUrl(movie.poster_path, 400);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "Unknown";
  const genreNames = movie.genre_ids
    .map((id) => genresById[id])
    .filter(Boolean)
    .slice(0, 2);

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <ImageWithFallback
          src={poster}
          alt={movie.title}
          className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
          fallbackSrc="https://via.placeholder.com/400x600?text=No+Image"
        />
        <div className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm">
          {movie.vote_average.toFixed(1)} / 10
        </div>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          {year}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-slate-900">
          {movie.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 line-clamp-2">
          {movie.overview || "No overview available"}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-500">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
            Votes: {movie.vote_count}
          </span>
          {genreNames.map((genre) => (
            <span
              key={genre}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
