import { GitCommit, RotateCcw } from "lucide-react";
import { commits, fileNames } from "../data/mockRepo";

/* ----- b. Commit History Log: drives the useReducer + revert flow ----- */
export default function CommitLog({ active, onPick, onRevert }) {
  return (
    <div className="divide-y divide-zinc-800">
      {commits.map((c) => (
        <div
          key={c.id}
          className={`px-3 py-2 ${active?.id === c.id ? "bg-zinc-800/60" : ""}`}
        >
          <button onClick={() => onPick(c)} className="block w-full text-left">
            <div className="flex items-center gap-2 text-sm text-zinc-200">
              <GitCommit size={14} className="text-amber-400" />
              <span className="font-medium">{c.message}</span>
            </div>
            <div className="mt-0.5 pl-6 font-mono text-xs text-zinc-500">
              {c.author} · {c.date} · {fileNames[c.fileId]}
            </div>
          </button>
          <div className="mt-1.5 pl-6">
            <button
              onClick={() => onRevert(c)}
              className="inline-flex items-center gap-1 rounded border border-zinc-700 px-2 py-0.5 text-xs text-zinc-400 hover:border-amber-500/50 hover:text-amber-400"
            >
              <RotateCcw size={11} /> Revert file to this version
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
