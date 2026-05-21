import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: jobs, error } = await supabase
    .from("jobs")
    .select("*");

  console.log(jobs, error);

  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-bold text-black">
          sheBuilds
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          India’s women-first tech hiring platform.
        </p>

        <div className="mt-10 grid gap-6">
          {jobs?.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-2xl font-semibold text-black">
                {job.title}
              </h2>

              <p className="mt-2 text-gray-700">
                {job.company}
              </p>

              <p className="text-gray-500">
                {job.location}
              </p>

              <p className="mt-4 text-gray-600">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}