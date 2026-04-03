import { render, screen } from "@testing-library/react";
import MovieCard from "@/components/MovieCard";
import { Movie } from "@/types/movie";

const movie: Movie = {
  id: 1,
  title: "Test Movie",
  overview: "An overview.",
  poster_path: null,
  backdrop_path: "/backdrop.jpg",
  release_date: "2024-01-01",
  vote_average: 7.5,
  vote_count: 123,
  genre_ids: [28, 12],
};

describe("MovieCard", () => {
  it("renders title and metadata", () => {
    render(
      <MovieCard
        movie={movie}
        genresById={{ 28: "Action", 12: "Adventure" }}
      />,
    );

    expect(screen.getByText("Test Movie")).toBeInTheDocument();
    expect(screen.getByText("2024-01-01")).toBeInTheDocument();
    expect(screen.getByText("Rating: 7.5")).toBeInTheDocument();
  });

  it("uses fallback image when poster_path is null", () => {
    render(
      <MovieCard
        movie={movie}
        genresById={{ 28: "Action", 12: "Adventure" }}
      />,
    );
    const image = screen.getByAltText("Test Movie") as HTMLImageElement;
    expect(image.src).toContain("via.placeholder.com");
  });
});
