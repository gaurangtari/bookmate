"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { listBooks, deleteBook, type BookMeta } from "@/lib/storage";

export default function LibraryPage() {
  const [books, setBooks] = useState<BookMeta[]>([]);

  async function refresh() {
    setBooks(await listBooks());
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Your Library</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Books are stored locally in your browser (IndexedDB). No account
            needed.
          </p>
        </div>
        <Link href="/upload" className="btn btn-primary">
          Add books
        </Link>
      </div>

      {books.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p>No books yet.</p>
          <p className="mt-2">
            <Link href="/upload" className="underline">
              Upload an EPUB
            </Link>{" "}
            to get started.
          </p>
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((b) => (
            <li
              key={b.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow flex gap-4"
            >
              <div className="w-16 h-24 bg-slate-200 dark:bg-slate-800 rounded-md flex items-center justify-center text-xs">
                {b.coverDataUrl ? (
                  <img
                    src={b.coverDataUrl}
                    alt=""
                    className="w-full h-full object-cover rounded-md"
                  />
                ) : (
                  "EPUB"
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">
                  {b.title || "Untitled book"}
                </div>
                {b.author && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {b.author}
                  </div>
                )}
                <div className="mt-2 flex gap-2">
                  <Link href={`/read/${b.id}`} className="btn btn-primary">
                    Read
                  </Link>
                  <button
                    className="btn"
                    onClick={async () => {
                      await deleteBook(b.id);
                      await refresh();
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
