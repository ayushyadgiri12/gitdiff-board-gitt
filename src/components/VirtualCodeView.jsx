import { useState, useMemo } from "react";
import _ from "lodash";

/* =========================================================================
   d. Smooth Code Scroller: list virtualization.
   Only the rows inside the viewport (plus overscan) are mounted.
   ========================================================================= */
export const ROW_H = 22;

export default function VirtualCodeView({ lines, query, useRegex }) {
  const [scrollTop, setScrollTop] = useState(0);
  const viewportH = 420;
  const overscan = 8;

  const total = lines.length;
  const start = Math.max(0, Math.floor(scrollTop / ROW_H) - overscan);
  const visibleCount = Math.ceil(viewportH / ROW_H) + overscan * 2;
  const end = Math.min(total, start + visibleCount);

  const matcher = useMemo(() => {
    if (!query) return null;
    try {
      return useRegex
        ? new RegExp(query, "i")
        : new RegExp(_.escapeRegExp(query), "i");
    } catch {
      return null;
    }
  }, [query, useRegex]);

  const slice = [];
  for (let i = start; i < end; i++) {
    const line = lines[i];
    const hit = matcher && matcher.test(line);
    slice.push(
      <div
        key={i}
        className={`flex font-mono text-xs leading-5 ${
          hit ? "bg-amber-500/15" : ""
        }`}
        style={{ position: "absolute", top: i * ROW_H, height: ROW_H, left: 0, right: 0 }}
      >
        <span className="select-none w-12 shrink-0 pr-3 text-right text-zinc-600">
          {i + 1}
        </span>
        <span className="text-zinc-300 whitespace-pre">{line}</span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5 text-xs text-zinc-500">
        <span className="font-mono">{total.toLocaleString()} lines</span>
        <span>only ~{end - start} rows mounted</span>
      </div>
      <div
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        className="overflow-auto bg-zinc-950"
        style={{ height: viewportH }}
      >
        <div style={{ height: total * ROW_H, position: "relative" }}>{slice}</div>
      </div>
    </div>
  );
}
