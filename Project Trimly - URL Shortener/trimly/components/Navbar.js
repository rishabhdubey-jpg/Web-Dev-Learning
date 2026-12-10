import React from "react";
import Link from "next/link";
import localFont from "next/font/local";

const poppins = localFont({
  src: "../app/fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
      <nav className="max-w-6xl mx-auto h-16 flex justify-between items-center px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className={`font-bold text-xl tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent flex items-center gap-2 ${poppins.className}`}>
            <span><img width="32" height="32" src="linkk.gif" alt="link" /></span> Trimly
          </span>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <li>
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/shorten" className="hover:text-white transition-colors">
              Shorten
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/rishabhdubey-jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-all"
          >
            GitHub
          </a>
          <Link
            href="/shorten"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-indigo-500 active:scale-[0.98] transition-all"
          >
            Try Now
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;