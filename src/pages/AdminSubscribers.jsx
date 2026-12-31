
import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { supabase } from "../lib/supabase.js";

const fmtDate = (iso) =>
  iso
    ? new Date(iso).toLocaleString("en-NG", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

export default function AdminSubscribers() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error: err } = await supabase
      .from("subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);

    if (err) {
      setError(err.message);
      setRows([]);
    } else {
      setRows(data ?? []);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id) => {
    if (deletingId) return;

    if (!window.confirm("Remove this subscriber?")) return;

    setDeletingId(id);
    setError("");

    const { error: err } = await supabase
      .from("subscribers")
      .delete()
      .eq("id", id);

    if (err) {
      setError(`Could not delete subscriber: ${err.message}`);
    } else {
      setRows((current) =>
        (current ?? []).filter((row) => row.id !== id)
      );
    }

    setDeletingId(null);
  };

  const list = (rows ?? []).filter((r) => {
    const matchChannel =
      filter === "all" || r.channel === filter;

    const q = query.trim().toLowerCase();

    const matchQ =
      !q ||
      [r.contact, r.channel, r.source]
        .filter(Boolean)
        .some((v) => v.toLowerCase().includes(q));

    return matchChannel && matchQ;
  });

  const exportCsv = () => {
    const headers = ["Date", "Contact", "Channel", "Source"];

    const esc = (v) =>
      `"${String(v ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.join(","),
      ...list.map((r) =>
        [r.created_at, r.contact, r.channel, r.source]
          .map(esc)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `greenpasture-subscribers-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl text-g">
            Alert Subscribers
          </h1>

          <p className="text-sm text-mut">
            Investors signed up for new estate launch alerts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3.5 py-2 text-sm font-semibold text-g hover:bg-mist disabled:opacity-60"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          {list.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-md bg-g px-4 py-2 text-sm font-bold text-white hover:bg-g2"
            >
              <Download size={15} />
              Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[
            ["all", "All"],
            ["email", "Email"],
            ["whatsapp", "WhatsApp"],
          ].map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                filter === k
                  ? "bg-g text-white"
                  : "bg-white text-g ring-1 ring-line hover:bg-mist"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mut"
          />

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search email or phone..."
            className="w-full rounded-lg border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-g2"
          />
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border-l-4 border-o bg-white p-4 text-sm text-g ring-1 ring-line">
          <p className="font-semibold">
            Subscriber operation failed
          </p>

          <p className="mt-1 text-xs text-mut">
            {error}
          </p>
        </div>
      )}

      {!rows && loading && (
        <p className="mt-8 text-mut">
          Loading subscribers...
        </p>
      )}

      {rows && list.length === 0 && !loading && !error && (
        <p className="mt-8 rounded-lg bg-white p-8 text-center text-mut ring-1 ring-line">
          No subscribers found.
        </p>
      )}

      <ul className="mt-6 space-y-2.5">
        {list.map((r) => {
          const isEmail = r.channel === "email";
          const waDigits = (r.contact || "").replace(
            /[^\d]/g,
            ""
          );

          return (
            <li
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 ring-1 ring-line"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-g">
                    {r.contact}
                  </span>

                  <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold uppercase text-g">
                    {r.channel || "unknown"}
                  </span>

                  {r.source && (
                    <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] text-mut">
                      {r.source}
                    </span>
                  )}
                </div>

                <p className="mt-0.5 text-xs text-mut">
                  {fmtDate(r.created_at)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {isEmail ? (
                  <a
                    href={`mailto:${r.contact}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-sage px-3 py-1.5 text-xs font-bold text-g hover:bg-mint"
                  >
                    <Mail size={13} />
                    Email
                  </a>
                ) : (
                  waDigits && (
                    <a
                      href={`https://wa.me/${waDigits}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-sage px-3 py-1.5 text-xs font-bold text-g hover:bg-mint"
                    >
                      <MessageCircle size={13} />
                      WhatsApp
                    </a>
                  )
                )}

                <button
                  type="button"
                  onClick={() => remove(r.id)}
                  disabled={deletingId === r.id}
                  aria-label={`Delete ${r.contact}`}
                  className="rounded p-1.5 text-mut hover:bg-mist hover:text-red-700 disabled:opacity-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
