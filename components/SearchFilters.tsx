"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Search, SlidersHorizontal } from "lucide-react";
import { getGenresClient } from "@/lib/tmdb-client";
import { Genre } from "@/types/movie";

interface SearchFiltersProps {
  initialGenres: Genre[];
  initialSearch?: string;
  initialGenre?: string;
  initialYear?: string;
}

export default function SearchFilters({
  initialGenres,
  initialSearch = "",
  initialGenre = "",
  initialYear = "",
}: SearchFiltersProps) {
  const router = useRouter();

  const { data: genres = initialGenres } = useQuery({
    queryKey: ["genres"],
    queryFn: getGenresClient,
    initialData: initialGenres,
    staleTime: 1000 * 60 * 60,
  });
  
  const isSyncing = useRef(false);

  const [query, setQuery] = useState(initialSearch);
  const [genre, setGenre] = useState(initialGenre);
  const [year, setYear] = useState(initialYear);

  useEffect(() => {
    isSyncing.current = true;
    setQuery(initialSearch);
    setGenre(initialGenre);
    setYear(initialYear);
  }, [initialSearch, initialGenre, initialYear]);

  useEffect(() => {
    if (isSyncing.current) {
      isSyncing.current = false;
      return;
    }
    const handler = setTimeout(() => {
      const params = new URLSearchParams();

      if (query) params.set("query", query);
      if (genre) params.set("genre", genre);
      if (year) params.set("year", year);

      router.replace(`/${params.toString() ? `?${params.toString()}` : ""}`);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [query, genre, year, router]);

  return (
    <form className="mb-8 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.3fr,1fr,0.7fr]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-xl border border-slate-200 bg-white px-10 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            placeholder="Search movies, cast, or plot keywords..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search movies"
          />
        </div>
        <div className="relative">
          <select
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            aria-label="Filter by genre"
          >
            <option value="">All genres</option>
            {genres.map((g) => (
              <option key={g.id} value={String(g.id)}>
                {g.name}
              </option>
            ))}
          </select>
        </div>
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full rounded-xl border border-slate-200 bg-white px-10 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            placeholder="Year"
            type="number"
            min={1900}
            max={2100}
            value={year}
            onChange={(event) => setYear(event.target.value)}
            aria-label="Filter by release year"
          />
        </div>
      </div>
    </form>
  );
}
