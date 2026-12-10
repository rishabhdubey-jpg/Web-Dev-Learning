import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Trimly — Modern, Privacy-First URL Shortener",
  description: "Shorten, customize, and share clean links in seconds with zero tracking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-x-hidden`}
      >
        {/* Ambient radial top spotlight */}
        <div className="pointer-events-none fixed inset-0 -z-10 flex justify-center">
          <div className="h-[380px] w-[780px] rounded-full bg-indigo-600/15 blur-[130px]" />
        </div>

        <Navbar />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </body>
    </html>
  );
}