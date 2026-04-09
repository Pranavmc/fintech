import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../state/AuthContext";

const PAGE_SIZE = 10;

export const AuditPage = () => {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.role !== "Admin") {
      return;
    }
    api.get("/audit").then((response) => setLogs(response.data));
  }, [user]);

  if (user?.role !== "Admin") {
    return <p className="text-slate-300">Audit visibility is restricted to administrators.</p>;
  }

  const totalPages = Math.max(1, Math.ceil(logs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const sliceStart = (safePage - 1) * PAGE_SIZE;
  const visible = logs.slice(sliceStart, sliceStart + PAGE_SIZE);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Immutable ledger</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Audit chain explorer</h2>
      </div>
      <div className="space-y-3">
        {visible.map((log) => (
          <div key={log._id} className="glass-card rounded-3xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-white">{log.action}</p>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  {log.entity} · {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
              <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                {log.userId?.email}
              </span>
            </div>
            <p className="mt-3 break-all text-xs text-slate-500">Prev: {log.previousHash}</p>
            <p className="mt-1 break-all text-xs text-emerald-300">Hash: {log.hash}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
        <span>
          Page <span className="text-white">{safePage}</span> of <span className="text-white">{totalPages}</span>
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="text-cyan-200 disabled:opacity-40"
          >
            Prev
          </button>
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => {
                const start = Math.max(1, safePage - 3);
                const end = Math.min(totalPages, safePage + 3);
                return p >= start && p <= end;
              })
              .map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={p === safePage ? "font-semibold text-white" : "text-cyan-200 hover:text-cyan-100"}
                >
                  {p}
                </button>
              ))}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="text-cyan-200 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
