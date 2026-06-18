import { useState } from "react";
import { GitMerge, Check } from "lucide-react";
import { conflict, fileNames } from "../data/mockRepo";

/* =========================================================================
   c. Conflict Fixer Screen: side-by-side, pick which side to keep.
   ========================================================================= */
export default function ConflictFixer() {
  const [picked, setPicked] = useState(null);
  const merged =
    picked === "ours"
      ? conflict.ours
      : picked === "theirs"
      ? conflict.theirs
      : null;

  const Side = ({ side, label, code }) => (
    <div
      className={`flex-1 rounded-lg border ${
        picked === side ? "border-amber-500/60" : "border-zinc-800"
      }`}
    >
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
        <span className="font-mono text-xs text-zinc-400">{label}</span>
        <button
          onClick={() => setPicked(side)}
          className={`flex items-center gap-1 rounded px-2 py-0.5 text-xs ${
            picked === side
              ? "bg-amber-500 text-zinc-950"
              : "border border-zinc-700 text-zinc-400 hover:text-amber-400"
          }`}
        >
          <Check size={11} /> Keep this
        </button>
      </div>
      <pre className="overflow-auto p-3 font-mono text-xs leading-5 text-zinc-300">
        {code}
      </pre>
    </div>
  );

  return (
    <div className="p-3">
      <div className="mb-3 flex items-center gap-2 text-sm text-zinc-300">
        <GitMerge size={15} className="text-amber-400" />
        Conflict in <span className="font-mono">{fileNames[conflict.fileId]}</span>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Side side="ours" label="Current change (ours)" code={conflict.ours} />
        <Side side="theirs" label="Incoming change (theirs)" code={conflict.theirs} />
      </div>
      <div className="mt-3 rounded-lg border border-zinc-800 bg-zinc-950">
        <div className="border-b border-zinc-800 px-3 py-1.5 text-xs text-zinc-500">
          Merged result
        </div>
        {merged ? (
          <pre className="p-3 font-mono text-xs leading-5 text-emerald-300">{merged}</pre>
        ) : (
          <div className="p-3 text-xs text-zinc-600">
            Pick a side above to resolve the conflict.
          </div>
        )}
      </div>
    </div>
  );
}
