import { act, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SearchFilters from "@/components/SearchFilters";
import type { ReactElement } from "react";

const replace = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe("SearchFilters", () => {
  beforeEach(() => {
    replace.mockClear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("updates the URL after debounce", () => {
    renderWithClient(
      <SearchFilters
        initialGenres={[{ id: 1, name: "Action" }]}
        initialSearch=""
        initialGenre=""
        initialYear=""
      />,
    );

    const input = screen.getByLabelText("Search movies");
    fireEvent.change(input, { target: { value: "batman" } });

    act(() => {
      vi.advanceTimersByTime(400);
    });

    expect(replace).toHaveBeenCalledWith("/?query=batman");
  });
});
