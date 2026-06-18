import { useMemo } from "react";
import _ from "lodash";
import { GitCommit } from "lucide-react";
import { commits } from "../data/mockRepo";

/* =========================================================================
   e. Author Grouping Tool: groupBy over the commit list.
   ========================================================================= */
export default function AuthorGroups({ onPick }) {
  const grouped = useMemo(() => _.groupBy(commits, "author"), []);
  return (
    <div className="p-1">
      {Object.entries(grouped).map(([author, list]) => (
        <div key={author} className="mb-2">
          <div className="flex items-center gap-2 px-2 py-1 text-xs uppercase tracking-wide text-zinc-500">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-amber-500/20 text-[10px] font-bold text-amber-400">
              {author[0]}
            </span>
            {author}
            <span className="ml-auto text-zinc-600">{list.length}</span>
          </div>
          {list.map((c) => (
            <button
              key={c.id}
              onClick={() => onPick(c)}
              className="flex w-full items-center gap-2 px-2 py-1 text-left text-sm text-zinc-400 hover:bg-zinc-800/60"
            >
              <GitCommit size={13} className="text-zinc-600" />
              <span className="truncate font-mono text-xs">{c.message}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
