export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-[#FBF6F7] px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-16 w-full animate-pulse rounded-2xl bg-white/80 shadow-sm" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="h-64 animate-pulse rounded-2xl bg-white/80 shadow-sm" />
          <div className="h-64 animate-pulse rounded-2xl bg-white/80 shadow-sm" />
        </div>
      </div>
    </main>
  );
}
