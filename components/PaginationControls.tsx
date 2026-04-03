import Link from "next/link";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  query?: string;
  genre?: string;
  year?: string;
}

const buildQuery = (
  page: number,
  query?: string,
  genre?: string,
  year?: string,
) => {
  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (genre) params.set("genre", genre);
  if (year) params.set("year", year);
  params.set("page", String(page));
  return `?${params.toString()}`;
};

const getPageItems = (page: number, totalPages: number) => {
  const safeTotal = Math.min(totalPages, 500);
  const pages = new Set<number>([1, safeTotal, page - 1, page, page + 1]);
  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= safeTotal)
    .sort((a, b) => a - b);

  const items: Array<number | "ellipsis"> = [];
  let last = 0;
  for (const p of sorted) {
    if (p - last > 1) items.push("ellipsis");
    items.push(p);
    last = p;
  }
  return items;
};

export default function PaginationControls({
  page,
  totalPages,
  query,
  genre,
  year,
}: PaginationControlsProps) {
  const safeTotal = Math.min(totalPages, 500);
  const prev = page > 1 ? page - 1 : null;
  const next = page < safeTotal ? page + 1 : null;
  const items = getPageItems(page, safeTotal);

  if (safeTotal <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {prev ? (
        <Link
          href={`/${buildQuery(prev, query, genre, year)}`}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
        >
          Previous
        </Link>
      ) : (
        <button
          disabled
          className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-400"
        >
          Previous
        </button>
      )}
      <div className="flex items-center gap-2">
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <span key={`e-${index}`} className="px-2 text-slate-400">
              ...
            </span>
          ) : (
            <Link
              key={item}
              href={`/${buildQuery(item, query, genre, year)}`}
              aria-current={item === page ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-sm font-semibold shadow-sm transition ${
                item === page
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:shadow"
              }`}
            >
              {item}
            </Link>
          ),
        )}
      </div>
      {next ? (
        <Link
          href={`/${buildQuery(next, query, genre, year)}`}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
        >
          Next
        </Link>
      ) : (
        <button
          disabled
          className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-400"
        >
          Next
        </button>
      )}
    </nav>
  );
}
