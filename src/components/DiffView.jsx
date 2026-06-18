import { useMemo } from "react";
import { Plus, Minus } from "lucide-react";
import { diffLines } from "../lib/diff";
import { fileNames } from "../data/mockRepo";

/* ----- The diff panel: highlights exactly which lines changed ----- */
export default function DiffView({ commit }) {
  const rows = useMemo(() => diffLines(commit.before, commit.after), [commit]);
  const adds = rows.filter((r) => r.t === "add").length;
  const dels = rows.filter((r) => r.t === "del").length;
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-zinc-800 px-3 py-2 text-xs">
        <span className="font-mono text-zinc-400">{fileNames[commit.fileId]}</span>
        <span className="flex items-center gap-1 text-emerald-400">
          <Plus size={11} />
          {adds}
        </span>
        <span className="flex items-center gap-1 text-rose-400">
          <Minus size={11} />
          {dels}
        </span>
      </div>
      <div className="overflow-auto bg-zinc-950" style={{ maxHeight: 360 }}>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`flex font-mono text-xs leading-5 ${
              r.t === "add"
                ? "bg-emerald-500/10"
                : r.t === "del"
                ? "bg-rose-500/10"
                : ""
            }`}
          >
            <span className="w-6 shrink-0 select-none text-center text-zinc-600">
              {r.t === "add" ? "+" : r.t === "del" ? "-" : ""}
            </span>
            <span
              className={`whitespace-pre ${
                r.t === "add"
                  ? "text-emerald-300"
                  : r.t === "del"
                  ? "text-rose-300"
                  : "text-zinc-400"
              }`}
            >
              {r.text || " "}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
