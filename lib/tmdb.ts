import { Genre, Movie, MovieListResponse } from "@/types/movie";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;
const ACCESS_TOKEN = process.env.API_READ_ACCESS_TOKEN;

const fetchTmdb = async <T>(
  path: string,
  params: Record<string, string | number | boolean> = {},
): Promise<T> => {
  if (!API_KEY && !ACCESS_TOKEN) {
    throw new Error(
      "TMDB_API_KEY or API_READ_ACCESS_TOKEN is required in environment variables.",
    );
  }

  const url = new URL(`${BASE_URL}${path}`);
  if (API_KEY) {
    url.searchParams.set("api_key", API_KEY);
  }
  url.searchParams.set("language", "en-US");

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  const headers: Record<string, string> = {};
  if (ACCESS_TOKEN) {
    headers.Authorization = `Bearer ${ACCESS_TOKEN}`;
  }

  const res = await fetch(url.toString(), { headers, cache: "force-cache" });

  if (!res.ok) {
    throw new Error(`TMDB fetch failed: ${res.status} ${res.statusText}`);
  }

  return (await res.json()) as T;
};

export const getGenres = async (): Promise<Genre[]> => {
  const data = await fetchTmdb<{ genres: Genre[] }>("/genre/movie/list");
  return data.genres || [];
};

interface GetMoviesOptions {
  page?: number;
  query?: string;
  genre?: string;
  year?: string;
}

export const getMovies = async ({
  page = 1,
  query,
  genre,
  year,
}: GetMoviesOptions): Promise<MovieListResponse> => {
  const params: Record<string, string | number | boolean> = {
    page,
    include_adult: false,
    sort_by: "popularity.desc",
  };

  if (year) {
    params.year = year;
  }

  if (query) {
    return await fetchTmdb<MovieListResponse>("/search/movie", {
      ...params,
      query,
    });
  }

  if (genre) {
    params.with_genres = genre;
  }

  return await fetchTmdb<MovieListResponse>("/discover/movie", params);
};

export const getMovieDetails = async (id: string): Promise<Movie | null> => {
  try {
    return await fetchTmdb<Movie>(`/movie/${id}`, {});
  } catch (error) {
    if (error instanceof Error && error.message.includes("404")) {
      return null;
    }
    throw error;
  }
};

export const getImageUrl = (path: string | null | undefined, width = 500) => {
  if (!path) return `https://via.placeholder.com/${width}x750?text=No+Image`;
  return `https://image.tmdb.org/t/p/w${width}${path}`;
};
