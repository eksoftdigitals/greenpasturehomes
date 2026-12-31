import { useCallback, useEffect, useState } from "react";
import { Download, Mail, MessageCircle, Phone, RefreshCw, Search, Trash2 } from "lucide-react";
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

export default function AdminEnquiries() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setError("");
    const { data, error: err } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (err) {
      setError(err.message);
      setRows([]);
      return;
    }
    setRows(data ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id) => {
    if (!window.confirm("Delete this enquiry?")) return;
    await supabase.from("enquiries").delete().eq("id", id);
    load();
  };

  const list = (rows ?? []).filter((r) => {
    const matchKind =
      filter === "all" ||
      (filter === "contact" && r.kind === "contact") ||
      (filter === "inspection" && (r.kind === "inspection" || r.kind === "inspection_modal"));
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      [r.name, r.email, r.phone, r.estate, r.reason, r.message]
        .filter(Boolean)
        .some((v) => v.toLowerCase().includes(q));
    return matchKind && matchQ;
  });

  const exportCsv = () => {
    const headers = ["Date", "Kind", "Name", "Email", "Phone", "Estate", "Reason", "Preferred Date", "Preferred Time", "Message"];
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [
      headers.join(","),
      ...list.map((r) =>
        [
          r.created_at,
          r.kind,
          r.name,
          r.email,
          r.phone,
          r.estate,
          r.reason || r.visit_mode,
          r.preferred_date,
          r.preferred_time,
          r.message,
        ]
          .map(esc)
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `greenpasture-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl text-g">Enquiries</h1>
          <p className="text-sm text-mut">Leads captured from Contact and Book Inspection forms.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3.5 py-2 text-sm font-semibold text-g hover:bg-mist"
          >
            <RefreshCw size={15} /> Refresh
          </button>
          {list.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-md bg-g px-4 py-2 text-sm font-bold text-white hover:bg-g2"
            >
              <Download size={15} /> Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[
            ["all", "All"],
            ["inspection", "Inspections"],
            ["contact", "Messages"],
          ].map(([k, l]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                filter === k ? "bg-g text-white" : "bg-white text-g ring-1 ring-line hover:bg-mist"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mut" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, estate, email..."
            className="w-full rounded-lg border border-line bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-g2"
          />
        </div>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border-l-4 border-o bg-white p-4 text-sm text-g ring-1 ring-line">
          <p className="font-semibold">Could not load enquiries table</p>
          <p className="mt-1 text-xs text-mut">{error}</p>
        </div>
      )}

      {!rows && !error && <p className="mt-8 text-mut">Loading...</p>}

      {rows && list.length === 0 && !error && (
        <p className="mt-8 rounded-lg bg-white p-8 text-center text-mut ring-1 ring-line">
          No enquiries found.
        </p>
      )}

      <ul className="mt-6 space-y-3">
        {list.map((r) => {
          const waPhone = (r.phone || "").replace(/[^\d]/g, "");
          return (
            <li key={r.id} className="rounded-xl bg-white p-5 ring-1 ring-line">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-lg font-semibold text-g">{r.name}</span>
                    <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold text-g">
                      {r.kind === "contact" ? "Message" : "Inspection"}
                    </span>
                    {r.estate && (
                      <span className="rounded-full bg-o/15 px-2.5 py-0.5 text-[11px] font-bold text-o2">
                        {r.estate}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-mut">{fmtDate(r.created_at)}</p>
                </div>

                <div className="flex items-center gap-2">
                  {waPhone && (
                    <a
                      href={`https://wa.me/${waPhone}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-sage px-3 py-1.5 text-xs font-bold text-g hover:bg-mint"
                    >
                      <MessageCircle size={13} /> WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(r.id)}
                    aria-label={`Delete enquiry from ${r.name}`}
                    className="rounded p-1.5 text-mut hover:bg-mist hover:text-red-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-mut">
                {r.email && (
                  <a href={`mailto:${r.email}`} className="inline-flex items-center gap-1 hover:text-g">
                    <Mail size={13} /> {r.email}
                  </a>
                )}
                {r.phone && (
                  <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1 hover:text-g">
                    <Phone size={13} /> {r.phone}
                  </a>
                )}
                {r.reason && <span>Reason: <b className="text-ink">{r.reason}</b></span>}
                {r.visit_mode && <span>Mode: <b className="text-ink">{r.visit_mode}</b></span>}
                {r.preferred_date && (
                  <span>
                    Date: <b className="text-ink">{r.preferred_date}</b>
                    {r.preferred_time ? ` at ${r.preferred_time}` : ""}
                  </span>
                )}
              </div>

              {r.message && (
                <p className="mt-3 rounded-lg bg-cream/80 p-3 text-sm text-ink">{r.message}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
