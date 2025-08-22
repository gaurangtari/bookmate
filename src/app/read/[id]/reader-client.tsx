// app/read/[id]/reader-client.tsx
"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import ePub, { Rendition } from "epubjs";
import Link from "next/link";
import {
  getBookBlob,
  getMeta,
  updateLastLocation,
  type BookMeta,
} from "@/lib/storage";

export default function ReaderClient({ id }: { id: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const renditionRef = useRef<Rendition | null>(null);
  const [meta, setMeta] = useState<BookMeta | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const fontKey = useMemo(() => `reader-font:${id}`, [id]);
  const [fontSize, setFontSize] = useState(100);

  useEffect(() => {
    const fs = localStorage.getItem(fontKey);
    if (fs) setFontSize(parseInt(fs, 10));
  }, [fontKey]);

  useEffect(() => {
    let canceled = false;

    (async () => {
      const m = await getMeta(id);
      setMeta(m || null);

      const blob = await getBookBlob(id);
      if (!blob) throw new Error("Book blob not found");

      // ✅ pass Blob directly to epub.js
      const book = ePub(blob);

      if (!containerRef.current) return;
      const rendition = book.renderTo(containerRef.current, {
        width: "100%",
        height: "100%",
        spread: "auto",
        manager: "default",
        allowScriptedContent: true,
      });
      renditionRef.current = rendition;

      rendition.themes.default({
        body: {
          background: "transparent",
          color: "inherit",
          lineHeight: "1.6",
        },
      });
      rendition.themes.fontSize(`${fontSize}%`);

      if (m?.lastLocation) {
        await rendition.display(m.lastLocation);
      } else {
        await rendition.display();
      }

      rendition.on("relocated", (loc) => {
        const cfi = loc?.start?.cfi;
        if (cfi) updateLastLocation(id, cfi);
      });

      const onKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") rendition.next();
        if (e.key === "ArrowLeft") rendition.prev();
      };
      window.addEventListener("keydown", onKey);

      await book.ready;
      if (!canceled) setIsReady(true);

      return () => {
        window.removeEventListener("keydown", onKey);
        rendition.destroy();
        renditionRef.current = null;
      };
    })().catch(console.error);

    return () => {
      canceled = true;
    };
  }, [id, fontSize]);

  // ...rest of component (Prev/Next, TOC, UI) unchanged...
}
