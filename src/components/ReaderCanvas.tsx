"use client";
import { ReactReader, ReactReaderStyle } from "react-reader";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReaderPrefs } from "./ReaderControls";

type Props = {
  bookUrl: string | ArrayBuffer | Blob;
  location?: string;
  onLocationChange?: (loc: string) => void;
  prefs: ReaderPrefs;
};

const baseStyles: Partial<ReactReaderStyle> = {
  readerArea: { height: "100%", background: "transparent" },
  container: { height: "100%" },
};

export default function ReaderCanvas({
  bookUrl,
  location,
  onLocationChange,
  prefs,
}: Props) {
  const [rendition, setRendition] = useState<any>(null);

  useEffect(() => {
    if (!rendition) return;
    const themeMap: Record<string, any> = {
      light: {
        body: {
          background: "var(--reader-bg)",
          color: "var(--reader-fg)",
        },
      },
      dark: {
        body: {
          background: "var(--reader-bg)",
          color: "var(--reader-fg)",
        },
      },
      sepia: {
        body: {
          background: "#f4ecd8",
          color: "#5b4636",
        },
      },
    };
    const theme = themeMap[prefs.theme];
    rendition.themes.register("custom", theme);
    rendition.themes.select("custom");
    rendition.themes.font(prefs.fontFamily);
    rendition.themes.fontSize(prefs.fontSize + "px");
    rendition.themes.override("line-height", String(prefs.lineHeight));
    rendition.themes.override("margin", `${prefs.margin}%`);
  }, [rendition, prefs]);

  return (
    <div className="reader-canvas">
      <ReactReader
        url={bookUrl as any}
        location={location}
        getRendition={(r) => setRendition(r)}
        locationChanged={(loc) => onLocationChange?.(loc)}
        styles={baseStyles}
      />
    </div>
  );
}
