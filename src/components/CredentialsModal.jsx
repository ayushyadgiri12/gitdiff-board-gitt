import { useState } from "react";
import { Shield, X, Lock, Eye, EyeOff } from "lucide-react";
import { useRepo } from "../context/RepoContext";

/* =========================================================================
   f. Project Credentials Hub: reads shared repo data straight from Context.
   ========================================================================= */
export default function CredentialsModal({ onClose }) {
  const repo = useRepo();
  const [show, setShow] = useState(false);
  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <span className="flex items-center gap-2 text-sm text-zinc-200">
            <Shield size={15} className="text-amber-400" /> Project Credentials Hub
          </span>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300">
            <X size={16} />
          </button>
        </div>
        <div className="space-y-3 p-4 text-sm">
          {[
            ["Repository", repo.name],
            ["Default branch", repo.branch],
            ["Remote", repo.remote],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between">
              <span className="text-zinc-500">{k}</span>
              <span className="font-mono text-zinc-300">{v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <span className="text-zinc-500">Access token</span>
            <span className="flex items-center gap-2 font-mono text-zinc-300">
              <Lock size={12} className="text-amber-400" />
              {show ? repo.token : "•".repeat(repo.token.length)}
              <button onClick={() => setShow((s) => !s)} className="text-zinc-500">
                {show ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
            </span>
          </div>
          <p className="pt-1 text-xs text-zinc-600">
            These values are shared from a single React Context — every panel reads the
            same source of truth.
          </p>
        </div>
      </div>
    </div>
  );
}
