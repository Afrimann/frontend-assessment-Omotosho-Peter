import { getImageUrl } from "@/lib/tmdb";

describe("TMDB lib", () => {
  it("builds valid image URL", () => {
    expect(getImageUrl("/abc.jpg", 500)).toBe(
      "https://image.tmdb.org/t/p/w500/abc.jpg",
    );
  });

  it("returns placeholder when no path", () => {
    expect(getImageUrl(null)).toContain("via.placeholder.com");
  });
});
