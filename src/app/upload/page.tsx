"use client";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { saveBookBlob, saveMeta, type BookMeta } from "@/lib/storage";
import { useRouter } from "next/navigation";

function randomId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function UploadPage() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setError(null);
    setBusy(true);
    try {
      for (const file of acceptedFiles) {
        if (!file.name.toLowerCase().endsWith(".epub")) {
          setError("Please upload .epub files");
          continue;
        }
        const id = randomId();
        await saveBookBlob(id, file);
        const meta: BookMeta = {
          id,
          title: file.name.replace(/\.epub$/i, ""),
          createdAt: Date.now(),
        };
        await saveMeta(meta);
      }
      router.push("/");
    } catch (e: any) {
      setError(e.message || "Failed to save book");
    } finally {
      setBusy(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/epub+zip": [".epub"] },
    multiple: true,
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Add books</h1>
      <div
        {...getRootProps()}
        className={`rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition
        ${
          isDragActive
            ? "border-slate-900 dark:border-slate-100 bg-slate-50 dark:bg-slate-900"
            : "border-slate-300 dark:border-slate-700"
        }`}
      >
        <input {...getInputProps()} />
        <p className="text-lg">Drag & drop EPUB files here</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          or click to browse
        </p>
      </div>
      {busy && <p>Saving…</p>}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
