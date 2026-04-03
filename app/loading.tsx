export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl py-10 lg:py-14">
      <div className="animate-pulse space-y-6">
        <div className="h-40 rounded-3xl bg-slate-200" />
        <div className="h-16 rounded-2xl bg-slate-200" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="h-80 rounded-2xl bg-slate-200" />
          ))}
        </div>
      </div>
    </main>
  );
}
