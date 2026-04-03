import { render, screen } from "@testing-library/react";
import PaginationControls from "@/components/PaginationControls";
import type { ReactNode } from "react";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

describe("PaginationControls", () => {
  it("builds correct next/previous links and highlights current page", () => {
    render(
      <PaginationControls
        page={2}
        totalPages={10}
        query="star"
        genre="12"
        year="2024"
      />,
    );

    const prev = screen.getByRole("link", { name: "Previous" });
    const next = screen.getByRole("link", { name: "Next" });
    const current = screen.getByRole("link", { name: "2" });

    expect(prev).toHaveAttribute(
      "href",
      "/?query=star&genre=12&year=2024&page=1",
    );
    expect(next).toHaveAttribute(
      "href",
      "/?query=star&genre=12&year=2024&page=3",
    );
    expect(current).toHaveAttribute("aria-current", "page");
  });
});
