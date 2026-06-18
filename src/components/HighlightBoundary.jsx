import { Component } from "react";
import { AlertTriangle } from "lucide-react";

/* =========================================================================
   g. Code Highlighter Safety: an Error Boundary catching highlighter crashes.
   ========================================================================= */
export class HighlightBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidUpdate(prev) {
    if (prev.codeKey !== this.props.codeKey && this.state.failed) {
      this.setState({ failed: false });
    }
  }
  render() {
    if (this.state.failed) {
      return (
        <div>
          <div className="flex items-center gap-2 border-b border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-400">
            <AlertTriangle size={13} />
            Highlighter failed — showing raw text instead of crashing.
          </div>
          <pre className="overflow-auto p-3 font-mono text-xs leading-5 text-zinc-300">
            {this.props.raw}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

/* A tiny keyword highlighter that can be forced to throw, to prove the boundary. */
export function Highlighter({ code, crash }) {
  if (crash) throw new Error("Tokenizer overflow on malformed token");
  const keywords = /\b(import|from|export|default|function|return|const|let|new)\b/g;
  return (
    <pre className="overflow-auto p-3 font-mono text-xs leading-5 text-zinc-300">
      {code.split("\n").map((line, i) => {
        const parts = line.split(keywords);
        return (
          <div key={i}>
            {parts.map((p, j) =>
              keywords.test(p) ? (
                <span key={j} className="text-amber-400">
                  {p}
                </span>
              ) : (
                <span key={j}>{p}</span>
              )
            )}
          </div>
        );
      })}
    </pre>
  );
}
