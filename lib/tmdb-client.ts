import { Genre } from "@/types/movie";

export const getGenresClient = async (): Promise<Genre[]> => {
  const res = await fetch("/api/genres");

  if (!res.ok) {
    throw new Error("Failed to load genres.");
  }

  return res.json();
};
