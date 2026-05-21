export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-bold">
          sheBuilds
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          India’s women-first tech hiring platform.
        </p>

        <button className="mt-8 rounded-xl bg-black px-6 py-3 text-white transition hover:opacity-80">
          Explore Jobs
        </button>
      </section>
    </main>
  );
}