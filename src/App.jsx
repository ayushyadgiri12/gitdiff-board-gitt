import { useState, useReducer, useMemo } from "react";
import { GitMerge, GitBranch, Search, Shield, Undo2, Redo2, Folder, Users } from "lucide-react";

import { RepoContext } from "./context/RepoContext";
import { fileTree, fileNames, commits, repoMeta, initialContents } from "./data/mockRepo";
import { reducer } from "./reducer/commitReducer";
import { searchAll } from "./lib/search";

import FileNode from "./components/FileNode";
import AuthorGroups from "./components/AuthorGroups";
import CommitLog from "./components/CommitLog";
import DiffView from "./components/DiffView";
import ConflictFixer from "./components/ConflictFixer";
import CredentialsModal from "./components/CredentialsModal";
import { HighlightBoundary, Highlighter } from "./components/HighlightBoundary";
import VirtualCodeView from "./components/VirtualCodeView";

/* =========================================================================
   GitDiff Board — a version-compare tool for programmers.
   App owns the reducer (b) and wires every panel together.
   ========================================================================= */
export default function App() {
  const bigFile = useMemo(
    () =>
      Array.from(
        { length: 5000 },
        (_unused, i) =>
          `export const route_${i} = { path: "/page/${i}", component: lazy(() => import("./pages/Page${i}")) };`
      ),
    []
  );

  const [state, dispatch] = useReducer(reducer, {
    contents: initialContents,
    past: [],
    future: [],
  });

  const [tab, setTab] = useState("files"); // files | authors
  const [selectedFile, setSelectedFile] = useState("f-app");
  const [activeCommit, setActiveCommit] = useState(commits[0]);
  const [view, setView] = useState("diff"); // diff | conflict | code
  const [crash, setCrash] = useState(false);
  const [creds, setCreds] = useState(false);
  const [query, setQuery] = useState("");
  const [useRegex, setUseRegex] = useState(false);

  const results = useMemo(
    () => searchAll(state.contents, query, useRegex),
    [state.contents, query, useRegex]
  );

  const codeForBoundary =
    view === "code" ? bigFile.slice(0, 60).join("\n") : state.contents[selectedFile] || "";

  const revert = (c) => dispatch({ type: "REVERT", fileId: c.fileId, content: c.after });

  return (
    <RepoContext.Provider value={repoMeta}>
      <div className="min-h-screen bg-zinc-950 font-sans text-zinc-200">
        {/* Toolbar */}
        <header className="flex flex-wrap items-center gap-3 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <GitMerge size={18} className="text-amber-400" />
            <span className="font-mono text-sm font-semibold tracking-tight">
              GitDiff<span className="text-amber-400">Board</span>
            </span>
          </div>
          <span className="flex items-center gap-1 rounded border border-zinc-700 px-2 py-0.5 font-mono text-xs text-zinc-400">
            <GitBranch size={11} /> {repoMeta.branch}
          </span>

          <div className="ml-auto flex flex-1 items-center gap-2 sm:max-w-md">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1.5">
              <Search size={14} className="text-zinc-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={useRegex ? "regex e.g. import.*Footer" : "search code…"}
                className="w-full bg-transparent font-mono text-xs text-zinc-200 outline-none placeholder:text-zinc-600"
              />
              <button
                onClick={() => setUseRegex((r) => !r)}
                title="Toggle regex"
                className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                  useRegex
                    ? "bg-amber-500 text-zinc-950"
                    : "border border-zinc-700 text-zinc-500"
                }`}
              >
                .*
              </button>
            </div>
          </div>

          <button
            onClick={() => setCreds(true)}
            className="flex items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 py-1.5 text-xs text-zinc-300 hover:border-amber-500/50"
          >
            <Shield size={13} className="text-amber-400" /> Credentials
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="border-r border-zinc-800 bg-zinc-900/40">
            <div className="flex border-b border-zinc-800 text-xs">
              {[
                ["files", "Files", Folder],
                ["authors", "Authors", Users],
              ].map(([id, label, Icon]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 py-2 ${
                    tab === id
                      ? "border-b-2 border-amber-400 text-amber-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  <Icon size={13} /> {label}
                </button>
              ))}
            </div>
            <div className="py-2" style={{ minHeight: 200 }}>
              {tab === "files" ? (
                fileTree.map((n) => (
                  <FileNode
                    key={n.id}
                    node={n}
                    depth={0}
                    selected={selectedFile}
                    onSelect={(id) => {
                      setSelectedFile(id);
                      if (id === "f-big") setView("code");
                    }}
                  />
                ))
              ) : (
                <AuthorGroups
                  onPick={(c) => {
                    setActiveCommit(c);
                    setView("diff");
                  }}
                />
              )}
            </div>
          </aside>

          {/* Main */}
          <main className="min-w-0">
            {/* View switcher */}
            <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 px-3 py-2">
              {[
                ["diff", "Diff"],
                ["conflict", "Conflict fixer"],
                ["code", "Code viewer"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  className={`rounded-md px-2.5 py-1 text-xs ${
                    view === id
                      ? "bg-zinc-800 text-amber-300"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {label}
                </button>
              ))}

              <div className="ml-auto flex items-center gap-1.5">
                <button
                  onClick={() => dispatch({ type: "UNDO" })}
                  disabled={!state.past.length}
                  className="flex items-center gap-1 rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-300 disabled:opacity-30"
                >
                  <Undo2 size={12} /> Undo
                </button>
                <button
                  onClick={() => dispatch({ type: "REDO" })}
                  disabled={!state.future.length}
                  className="flex items-center gap-1 rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-300 disabled:opacity-30"
                >
                  <Redo2 size={12} /> Redo
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px]">
              {/* Center content */}
              <section className="min-w-0 border-b border-zinc-800 lg:border-b-0 lg:border-r">
                {query ? (
                  <div className="p-3">
                    <div className="mb-2 text-xs text-zinc-500">
                      {results === "invalid"
                        ? "Invalid regular expression."
                        : `${results.length} match${results.length === 1 ? "" : "es"}`}
                    </div>
                    {Array.isArray(results) &&
                      results.map((r, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setSelectedFile(r.fileId);
                            setQuery("");
                            setView("code");
                          }}
                          className="block w-full rounded px-2 py-1 text-left hover:bg-zinc-800/60"
                        >
                          <span className="font-mono text-xs text-amber-400">
                            {fileNames[r.fileId]}:{r.line}
                          </span>
                          <span className="ml-2 font-mono text-xs text-zinc-400">
                            {r.text}
                          </span>
                        </button>
                      ))}
                  </div>
                ) : view === "diff" ? (
                  <DiffView commit={activeCommit} />
                ) : view === "conflict" ? (
                  <ConflictFixer />
                ) : (
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-1.5">
                      <span className="font-mono text-xs text-zinc-400">
                        {fileNames[selectedFile]}
                      </span>
                      <button
                        onClick={() => setCrash((c) => !c)}
                        className="rounded border border-zinc-700 px-2 py-0.5 text-xs text-zinc-400 hover:text-amber-400"
                      >
                        {crash ? "Recover highlighter" : "Simulate highlighter crash"}
                      </button>
                    </div>
                    {selectedFile === "f-big" ? (
                      <VirtualCodeView
                        lines={bigFile}
                        query={query}
                        useRegex={useRegex}
                      />
                    ) : (
                      <HighlightBoundary raw={codeForBoundary} codeKey={selectedFile}>
                        <Highlighter code={codeForBoundary} crash={crash} />
                      </HighlightBoundary>
                    )}
                  </div>
                )}
              </section>

              {/* Commit history rail */}
              <aside className="bg-zinc-900/40">
                <div className="border-b border-zinc-800 px-3 py-2 text-xs uppercase tracking-wide text-zinc-500">
                  Commit history
                </div>
                <CommitLog
                  active={activeCommit}
                  onPick={(c) => {
                    setActiveCommit(c);
                    setView("diff");
                    setSelectedFile(c.fileId);
                  }}
                  onRevert={revert}
                />
              </aside>
            </div>
          </main>
        </div>

        {creds && <CredentialsModal onClose={() => setCreds(false)} />}
      </div>
    </RepoContext.Provider>
  );
}
