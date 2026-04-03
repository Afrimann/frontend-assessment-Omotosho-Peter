export default function MovieResultsFallback() {
  return (
    <section className="mt-10 animate-pulse space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-28 rounded-2xl bg-slate-200" />
        <div className="h-28 rounded-2xl bg-slate-200" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-80 rounded-2xl bg-slate-200" />
        ))}
      </div>
    </section>
  );
}
