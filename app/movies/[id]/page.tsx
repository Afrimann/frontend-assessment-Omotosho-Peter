import { getImageUrl, getMovieDetails } from "@/lib/tmdb";
import Breadcrumb from "@/components/Breadcrumb";
import ImageWithFallback from "@/components/ImageWithFallback";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  if (!movie) {
    return {
      title: "Movie Not Found",
      description: "The requested movie could not be found.",
    };
  }

  return {
    title: movie.title,
    description: movie.overview || "TMDB movie detail",
    openGraph: {
      title: movie.title,
      description: movie.overview,
      images: [
        movie.backdrop_path
          ? { url: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` }
          : { url: "https://via.placeholder.com/1200x630?text=No+Image" },
      ],
    },
  };
}

export default async function MovieDetail({ params }: PageProps) {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  if (!movie) {
    notFound();
  }

  const genres = movie.genres?.map((g) => g.name).join(", ") ?? "Unknown";
  const poster = getImageUrl(movie.poster_path, 500);
  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : "https://via.placeholder.com/1200x675?text=No+Image";
  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown";

  return (
    <main className="mx-auto max-w-6xl py-10 lg:py-14">
      <Breadcrumb title={movie.title} />
      <article className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <ImageWithFallback
              src={backdrop}
              alt={movie.title}
              className="h-72 w-full object-cover md:h-96"
              fallbackSrc="https://via.placeholder.com/1200x675?text=No+Image"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Rating
              </p>
              <p className="mt-2 font-display text-2xl text-slate-900">
                {movie.vote_average.toFixed(1)} / 10
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {movie.vote_count} votes
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Runtime
              </p>
              <p className="mt-2 font-display text-2xl text-slate-900">
                {movie.runtime ? `${movie.runtime} min` : "N/A"}
              </p>
              <p className="mt-2 text-xs text-slate-500">Release {releaseYear}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Status
              </p>
              <p className="mt-2 font-display text-2xl text-slate-900">
                {movie.status ?? "N/A"}
              </p>
              <p className="mt-2 text-xs text-slate-500">TMDB official</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-start gap-4">
            <ImageWithFallback
              src={poster}
              alt={movie.title}
              className="h-40 w-28 flex-shrink-0 rounded-xl object-cover shadow"
              fallbackSrc="https://via.placeholder.com/300x450?text=No+Image"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {movie.release_date || "Unknown release"}
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold text-slate-900">
                {movie.title}
              </h1>
              <p className="mt-3 text-sm text-slate-600">{genres}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-slate-700">
            {movie.overview || "No overview available."}
          </p>

          {movie.homepage && (
            <a
              href={movie.homepage}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              Official page
            </a>
          )}
        </div>
      </article>
    </main>
  );
}
