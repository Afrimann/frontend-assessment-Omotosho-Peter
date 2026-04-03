export default function MovieLoading() {
  return (
    <main className="mx-auto max-w-6xl py-10 lg:py-14">
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-40 rounded bg-slate-200" />
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-4">
            <div className="h-72 rounded-3xl bg-slate-200 md:h-96" />
            <div className="grid gap-3 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-24 rounded-2xl bg-slate-200" />
              ))}
            </div>
          </div>
          <div className="h-96 rounded-3xl bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
