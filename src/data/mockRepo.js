/* =========================================================================
   Mock data: a small React repo with a real commit history.
   Each commit stores before/after content so we can compute true diffs.
   ========================================================================= */
export const initialContents = {
  "f-app": `import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Header title="GitDiff Board" />
      <main>Welcome back.</main>
      <Footer year={2026} />
    </div>
  );
}`,
  "f-header": `export default function Header({ title }) {
  return (
    <header className="topbar">
      <h1>{title}</h1>
      <nav>
        <a href="/repos">Repos</a>
        <a href="/commits">Commits</a>
      </nav>
    </header>
  );
}`,
  "f-footer": `export default function Footer({ year }) {
  return <footer>© {year} GitDiff Board</footer>;
}`,
  "f-utils": `export function formatDate(d) {
  return new Date(d).toLocaleDateString();
}`,
};

export const fileTree = [
  {
    id: "d-src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "d-components",
        name: "components",
        type: "folder",
        children: [
          { id: "f-header", name: "Header.jsx", type: "file" },
          { id: "f-footer", name: "Footer.jsx", type: "file" },
        ],
      },
      {
        id: "d-utils",
        name: "utils",
        type: "folder",
        children: [{ id: "f-utils", name: "date.js", type: "file" }],
      },
      { id: "f-app", name: "App.jsx", type: "file" },
      { id: "f-big", name: "generated.routes.js", type: "file" },
    ],
  },
  { id: "f-readme", name: "README.md", type: "file" },
];

export const fileNames = {
  "f-app": "src/App.jsx",
  "f-header": "src/components/Header.jsx",
  "f-footer": "src/components/Footer.jsx",
  "f-utils": "src/utils/date.js",
  "f-readme": "README.md",
  "f-big": "src/generated.routes.js",
};

export const commits = [
  {
    id: "c5",
    author: "Ayush",
    message: "Add year prop to Footer",
    date: "2026-06-14",
    fileId: "f-footer",
    before: `export default function Footer() {
  return <footer>GitDiff Board</footer>;
}`,
    after: initialContents["f-footer"],
  },
  {
    id: "c4",
    author: "Priya",
    message: "Add navigation links to Header",
    date: "2026-06-12",
    fileId: "f-header",
    before: `export default function Header({ title }) {
  return (
    <header className="topbar">
      <h1>{title}</h1>
    </header>
  );
}`,
    after: initialContents["f-header"],
  },
  {
    id: "c3",
    author: "Ayush",
    message: "Pass year into Footer from App",
    date: "2026-06-11",
    fileId: "f-app",
    before: `import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Header title="GitDiff Board" />
      <Footer />
    </div>
  );
}`,
    after: initialContents["f-app"],
  },
  {
    id: "c2",
    author: "Priya",
    message: "Create date util helper",
    date: "2026-06-10",
    fileId: "f-utils",
    before: "",
    after: initialContents["f-utils"],
  },
  {
    id: "c1",
    author: "Ayush",
    message: "Scaffold App shell",
    date: "2026-06-09",
    fileId: "f-app",
    before: "",
    after: `export default function App() {
  return <div className="app">Welcome back.</div>;
}`,
  },
];

/* A single file with an open merge conflict (ours vs theirs). */
export const conflict = {
  fileId: "f-header",
  base: `      <a href="/repos">Repos</a>`,
  ours: `      <a href="/repositories">Repositories</a>
      <a href="/settings">Settings</a>`,
  theirs: `      <a href="/repos">Repos</a>
      <a href="/commits">Commits</a>`,
};

export const repoMeta = {
  name: "gitdiff-board",
  branch: "main",
  remote: "github.com/ayush/gitdiff-board",
  token: "ghp_7Qx29Lm4Z",
};
