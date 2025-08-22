"use client";
import Link from "next/link";
import { useTheme } from "next-themes";

export default function TopBar() {
  const { theme, setTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 sticky top-0 bg-bg-light/80 dark:bg-bg-dark/80 backdrop-blur z-40">
      <div className="container-max h-full flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-lg">
          📚 EpubReader
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/upload" className="btn">
            Add books
          </Link>
          <button className="btn" onClick={() => setTheme(next)}>
            Toggle {next === "dark" ? "Dark" : "Light"}
          </button>
        </nav>
      </div>
    </header>
  );
}
