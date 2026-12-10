"use client";
import Link from "next/link";
import React, { useState } from "react";

const Shorten = () => {
  const [url, setUrl] = useState("");
  const [shorturl, setShorturl] = useState("");
  const [generated, setGenerated] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [copied, setCopied] = useState(false);

  const generate = async (e) => {
    e.preventDefault();
    if (!url.trim() || !shorturl.trim()) {
      setStatus({ type: "error", message: "Please fill in both fields." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          shorturl: shorturl.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error (${response.status})`);
      }

      const result = await response.json();

      if (result.success) {
        const host = process.env.NEXT_PUBLIC_HOST || window.location.origin;
        setGenerated(`${host}/${shorturl.trim()}`);
        setStatus({ type: "success", message: result.message });
        setUrl("");
        setShorturl("");
      } else {
        setStatus({ type: "error", message: result.message || "Could not create link." });
      }
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", message: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-900/70 p-8 backdrop-blur-xl shadow-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Create a Short Link
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Paste your long destination URL and choose a custom alias.
          </p>
        </div>

        <form onSubmit={generate} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Destination URL
            </label>
            <input
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/very-long-article-path"
              className="w-full rounded-xl border border-white/10 bg-zinc-950/90 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-1.5">
              Custom Back-Half
            </label>
            <div className="flex items-center rounded-xl border border-white/10 bg-zinc-950/90 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all overflow-hidden">
              <span className="pl-4 pr-1 text-sm font-mono text-zinc-500 select-none">
                /
              </span>
              <input
                type="text"
                required
                value={shorturl}
                onChange={(e) => setShorturl(e.target.value.replace(/\s+/g, "-"))}
                placeholder="my-custom-link"
                className="w-full bg-transparent pr-4 py-3 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 active:scale-[0.99] transition-all cursor-pointer"
          >
            {loading ? "Generating..." : "Shorten URL"}
          </button>
        </form>

        {/* Inline Feedback Banner */}
        {status.message && (
          <div
            className={`mt-5 rounded-xl border px-4 py-3 text-xs font-medium ${status.type === "error"
                ? "border-red-500/30 bg-red-500/10 text-red-300"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              }`}
          >
            {status.message}
          </div>
        )}

        {/* Generated Link Result Box */}
        {generated && (
          <div className="mt-6 rounded-xl border border-indigo-500/30 bg-indigo-950/25 p-4">
            <p className="text-xs font-medium text-indigo-300 mb-2">
              Your shortened Trimly link is ready:
            </p>
            <div className="flex items-center justify-between gap-3 rounded-lg bg-zinc-950/90 border border-white/10 px-3.5 py-2.5">
              <Link
                target="_blank"
                href={generated}
                className="font-mono text-sm text-white hover:text-indigo-400 truncate transition-colors"
              >
                {generated}
              </Link>
              <button
                type="button"
                onClick={copyToClipboard}
                className="shrink-0 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shorten;