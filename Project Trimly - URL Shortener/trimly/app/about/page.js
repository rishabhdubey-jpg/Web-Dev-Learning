import Link from "next/link";

export default function About() {
  return (
    <main className="py-16 md:py-24 max-w-3xl mx-auto">
      <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-8 sm:p-10 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
          About Trimly
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Built for fast, clutter-free link sharing.
        </h1>

        <p className="text-zinc-400 leading-relaxed">
          Most URL shorteners lock basic custom aliases behind paywalls, force account sign-ups, or inject tracking scripts before redirecting your visitors. Trimly removes all of that friction—paste a URL, pick your custom slug, and share it immediately.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
            <h2 className="text-sm font-semibold text-white mb-1">Tech Stack</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Built with Next.js App Router, React, Tailwind CSS, and MongoDB Atlas for low-latency redirects.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
            <h2 className="text-sm font-semibold text-white mb-1">Open Source</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Developed by Rishabh Dubey. Inspect the source code or contribute directly on GitHub.
            </p>
          </div>
        </div>

        <div className="pt-4">
          <Link
            href="/shorten"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-all"
          >
            Create a Short Link →
          </Link>
        </div>
      </div>
    </main>
  );
}