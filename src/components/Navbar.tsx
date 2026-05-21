import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-black"
        >
          sheBuilds
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-gray-700 hover:text-black"
          >
            Jobs
          </Link>

          <Link
            href="/post-job"
            className="rounded-xl bg-black px-4 py-2 text-white"
          >
            Post Job
          </Link>
        </div>
      </div>
    </nav>
  );
}