"use client";
import { useEffect, useMemo, useState } from "react";

export type ReaderPrefs = {
  fontFamily: string;
  fontSize: number; // in px
  lineHeight: number;
  margin: number; // % for epub.js spread css vars
  theme: "light" | "dark" | "sepia";
};

const FONTS = [
  { label: "System", value: "system-ui" },
  {
    label: "Serif",
    value: 'Georgia, Cambria, "Times New Roman", Times, serif',
  },
  { label: "Sans", value: "Inter, ui-sans-serif, system-ui, -apple-system" },
  { label: "OpenDyslexic", value: "OpenDyslexic, system-ui" },
];

export default function ReaderControls(props: {
  prefs: ReaderPrefs;
  onChange: (p: ReaderPrefs) => void;
  onExportLocation?: () => void;
  onDelete?: () => void;
}) {
  const { prefs, onChange, onExportLocation, onDelete } = props;
  const [local, setLocal] = useState(prefs);

  useEffect(() => setLocal(prefs), [prefs]);

  useEffect(() => {
    const t = setTimeout(() => onChange(local), 80);
    return () => clearTimeout(t);
  }, [local]);

  return (
    <div className="reader-panel space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Reader Settings</h2>
        <span className="badge">session</span>
      </div>

      <div className="control-group">
        <label className="control-label">Font</label>
        <select
          className="control-input"
          value={local.fontFamily}
          onChange={(e) => setLocal({ ...local, fontFamily: e.target.value })}
        >
          {FONTS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label className="control-label">Font size: {local.fontSize}px</label>
        <input
          type="range"
          min={12}
          max={28}
          value={local.fontSize}
          onChange={(e) =>
            setLocal({ ...local, fontSize: parseInt(e.target.value) })
          }
          className="w-full"
        />
      </div>

      <div className="control-group">
        <label className="control-label">
          Line spacing: {local.lineHeight.toFixed(1)}
        </label>
        <input
          type="range"
          min={1.2}
          max={2.0}
          step={0.1}
          value={local.lineHeight}
          onChange={(e) =>
            setLocal({ ...local, lineHeight: parseFloat(e.target.value) })
          }
          className="w-full"
        />
      </div>

      <div className="control-group">
        <label className="control-label">Margins: {local.margin}%</label>
        <input
          type="range"
          min={2}
          max={15}
          step={1}
          value={local.margin}
          onChange={(e) =>
            setLocal({ ...local, margin: parseInt(e.target.value) })
          }
          className="w-full"
        />
      </div>

      <div className="control-group">
        <label className="control-label">Theme</label>
        <div className="flex gap-2">
          {(["light", "dark", "sepia"] as const).map((t) => (
            <button
              key={t}
              className={`btn ${local.theme === t ? "btn-primary" : ""}`}
              onClick={() => setLocal({ ...local, theme: t })}
            >
              {t.capitalize ? t.capitalize() : t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 flex gap-2">
        {onExportLocation && (
          <button className="btn" onClick={onExportLocation}>
            Copy location
          </button>
        )}
        {onDelete && (
          <button className="btn-danger btn" onClick={onDelete}>
            Delete book
          </button>
        )}
      </div>
    </div>
  );
}
