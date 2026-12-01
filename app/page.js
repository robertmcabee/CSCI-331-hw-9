export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <main className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <h1 className="text-3xl font-bold text-slate-600">Home</h1>
        <a className="text-blue-500 hover:text-blue-700" href="/store">
          Store
        </a>
        <a className="text-blue-500 hover:text-blue-700" href="/counters">
          Counters
        </a>
        <a className="text-blue-500 hover:text-blue-700" href="/about">
          About
        </a>
      </main>
    </div>
  );
}
