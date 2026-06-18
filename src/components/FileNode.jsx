import { useState } from "react";
import { Folder, FolderOpen, FileCode, ChevronRight, ChevronDown } from "lucide-react";

/* =========================================================================
   a. File Structure Viewer: a component that recursively renders itself.
   ========================================================================= */
export default function FileNode({ node, depth, selected, onSelect }) {
  const [open, setOpen] = useState(true);
  const pad = { paddingLeft: 8 + depth * 14 };

  if (node.type === "folder") {
    return (
      <div>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center gap-1.5 py-1 text-left text-sm text-zinc-300 hover:bg-zinc-800/60"
          style={pad}
        >
          {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          {open ? (
            <FolderOpen size={14} className="text-amber-400/80" />
          ) : (
            <Folder size={14} className="text-amber-400/80" />
          )}
          <span className="font-mono">{node.name}</span>
        </button>
        {open &&
          node.children.map((c) => (
            <FileNode
              key={c.id}
              node={c}
              depth={depth + 1}
              selected={selected}
              onSelect={onSelect}
            />
          ))}
      </div>
    );
  }
  return (
    <button
      onClick={() => onSelect(node.id)}
      className={`flex w-full items-center gap-1.5 py-1 text-left text-sm hover:bg-zinc-800/60 ${
        selected === node.id ? "bg-zinc-800 text-amber-300" : "text-zinc-400"
      }`}
      style={pad}
    >
      <FileCode size={14} className="ml-3.5 shrink-0" />
      <span className="font-mono">{node.name}</span>
    </button>
  );
}
