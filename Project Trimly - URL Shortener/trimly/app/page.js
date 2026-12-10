import localFont from "next/font/local";
import Link from "next/link";

const poppins = localFont({
  src: "../app/fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  return (
    <main className="py-16 md:py-24">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Hero Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Zero tracking · No sign-up required
          </div>

          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] ${poppins.className}`}
          >
            Short links,{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              crafted for speed.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
            Trimly is the straightforward URL shortener built for creators and developers. Turn long, messy links into clean custom aliases without invasive trackers or mandatory logins.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/shorten"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 hover:bg-zinc-200 active:scale-[0.98] transition-all"
            >
              Start Shortening →
            </Link>
            <a
              href="https://github.com/rishabhdubey-jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 bg-zinc-900/80 px-6 py-3 text-sm font-semibold text-zinc-200 hover:bg-zinc-800 hover:border-white/20 transition-all"
            >
              View on GitHub
            </a>
          </div>
        </div>

        {/* Right Hero Visual: Sleek SaaS Link Preview Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-xl shadow-2xl">
            <div className="absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 blur-xl" />

            {/* Window Dots */}
            <div className="flex items-center gap-1.5 mb-6">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="ml-2 text-xs font-mono text-zinc-500">trimly.link/preview</span>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/5 bg-zinc-950/80 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1">Destination URL</p>
                <p className="text-xs font-mono text-zinc-400 truncate">
                  https://github.com/rishabhdubey-jpg/projects/trimly-url-shortener?ref=portfolio
                </p>
              </div>

              <div className="flex justify-center">
                <div className="rounded-full border border-indigo-500/30 bg-indigo-500/10 p-2 text-indigo-400 text-xs font-mono">
                  ↓ Instant Alias
                </div>
              </div>

              <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-indigo-300/80 mb-0.5">Trimly Link</p>
                  <p className="text-sm font-mono font-semibold text-white">trimly.app/launch</p>
                </div>
                <span className="rounded-lg bg-indigo-600/20 border border-indigo-500/30 px-2.5 py-1 text-xs font-medium text-indigo-300">
                  Active
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Feature Strip */}
      <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Custom Aliases",
            desc: "Pick memorable, branded slugs instead of random strings of characters.",
          },
          {
            title: "Privacy First",
            desc: "No cookie banners, no user profiling, and zero third-party ad trackers.",
          },
          {
            title: "Edge-Ready Redirects",
            desc: "Powered by Next.js App Router and MongoDB for instant resolution.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 hover:border-white/20 transition-colors"
          >
            <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}