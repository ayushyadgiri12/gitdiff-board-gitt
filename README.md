# GitDiff Board

A version-compare tool for programmers, built with React. Browse a repository, view the full commit history, see exactly which lines were added or removed in every change, resolve merge conflicts side-by-side, and search code with regex.

## Live Demo

> Add your deployed link here after deploying (Vercel / Netlify / GitHub Pages).

## Tech Stack

- **React 18** (Vite)
- **Tailwind CSS v4** for styling
- **lucide-react** for icons
- **lodash** for data grouping
- No backend — all data is mocked in-app, per the evaluation brief (focus is on React skills).

## Features

| Feature | Implementation |
| --- | --- |
| File Structure Viewer | Recursive `FileNode` component that renders folders/files as a nested tree |
| Commit History Log (Undo) | `useReducer` with `past` / `future` stacks for revert + undo/redo |
| Conflict Fixer Screen | Side-by-side "ours vs theirs" view with a derived merged result |
| Smooth Code Scroller | List virtualization — only the rows in the viewport are mounted (handles a 5,000-line file) |
| Author Grouping Tool | `lodash.groupBy` over the commit list |
| Project Credentials Hub | React Context API as a single shared source of repo metadata |
| Code Highlighter Safety | Error Boundary (class component) that falls back to raw text on a highlighter crash |
| Advanced Code Search | Controlled input with `RegExp`-based matching and invalid-pattern handling |

## Setup

```bash
npm install
npm run dev
```

Then open the `http://localhost:5173` link it prints.

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
gitdiff-board/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                    # React entry point
    ├── index.css                   # Tailwind import
    ├── App.jsx                     # Composition root — wires every panel together
    ├── data/
    │   └── mockRepo.js              # File tree, commit history, conflict scenario, repo metadata
    ├── context/
    │   └── RepoContext.jsx          # Shared repo credentials (Context API)
    ├── reducer/
    │   └── commitReducer.js         # Undo/redo + revert logic (useReducer)
    ├── lib/
    │   ├── diff.js                  # Line diff via Longest Common Subsequence
    │   └── search.js                # Regex search across every file's content
    └── components/
        ├── FileNode.jsx             # Recursive file tree
        ├── CommitLog.jsx            # Commit history list + revert action
        ├── DiffView.jsx             # Line-by-line diff panel
        ├── ConflictFixer.jsx        # Side-by-side conflict resolver
        ├── AuthorGroups.jsx         # lodash.groupBy commit grouping
        ├── CredentialsModal.jsx     # Reads shared data from Context
        ├── HighlightBoundary.jsx    # Error Boundary + keyword highlighter
        └── VirtualCodeView.jsx      # List virtualization for a 5,000-line file
```
