import Link from "next/link";

interface BreadcrumbProps {
  title: string;
}

export default function Breadcrumb({ title }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
      <ol className="flex items-center gap-2">
        <li>
          <Link href="/" className="font-semibold text-slate-700 hover:text-slate-900">
            Movies
          </Link>
        </li>
        <li className="text-slate-300">/</li>
        <li aria-current="page" className="font-semibold text-slate-900">
          {title}
        </li>
      </ol>
    </nav>
  );
}
