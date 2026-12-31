import { useCallback, useEffect, useState } from "react";
import { ImagePlus, Megaphone, Pencil, Plus, Sparkles, Trash2, X } from "lucide-react";
import { supabase, imageUrl } from "../lib/supabase.js";

const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function uploadPromoImage(file, max = 1400) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / bmp.width);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((res) => c.toBlob(res, "image/webp", 0.84));
  const path = `promos/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, "")) || "promo"}.webp`;
  const { error } = await supabase.storage.from("gallery").upload(path, blob, { contentType: "image/webp" });
  if (error) throw error;
  return path;
}

const field =
  "mt-1 w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-g2 focus:ring-2 focus:ring-g2/20";
const btn =
  "inline-flex items-center gap-2 rounded-md bg-g px-5 py-2.5 font-bold text-white transition hover:bg-g2 disabled:opacity-60";

export default function AdminPromos() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  const load = useCallback(async () => {
    setError("");
    const { data, error: err } = await supabase
      .from("promos")
      .select("*")
      .order("created_at", { ascending: false });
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

  const toggleActive = async (row) => {
    const next = !row.active;
    if (next) {
      await supabase.from("promos").update({ active: false }).neq("id", row.id);
    }
    await supabase.from("promos").update({ active: next }).eq("id", row.id);
    load();
  };

  const remove = async (row) => {
    if (!window.confirm(`Delete promo "${row.title}"?`)) return;
    await supabase.from("promos").delete().eq("id", row.id);
    load();
  };

  if (editing) {
    return (
      <PromoEditor
        promo={editing}
        onDone={() => {
          setEditing(null);
          load();
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl text-g">Promos & Popups</h1>
          <p className="text-sm text-mut">
            Create promotional popups. The active promo appears automatically to website visitors.
          </p>
        </div>
        <button className={btn} onClick={() => setEditing({})}>
          <Plus size={18} /> New promo
        </button>
      </div>

      {error && (
        <div className="mt-6 rounded-lg border-l-4 border-o bg-white p-4 text-sm text-g ring-1 ring-line">
          <p className="font-semibold">Could not load promos table</p>
          <p className="mt-1 text-xs text-mut">{error}</p>
        </div>
      )}

      {!rows && !error && <p className="mt-8 text-mut">Loading...</p>}

      {rows && rows.length === 0 && !error && (
        <div className="mt-8 rounded-xl bg-white p-8 text-center ring-1 ring-line">
          <Megaphone size={28} className="mx-auto text-g2" />
          <p className="mt-2 font-semibold text-g">No promos yet</p>
          <p className="mt-1 text-sm text-mut">
            Click &ldquo;New promo&rdquo; to launch a seasonal discount, flash offer, or estate launch popup.
          </p>
        </div>
      )}

      <ul className="mt-8 space-y-3">
        {rows?.map((r) => (
          <li
            key={r.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 ring-1 ring-line"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-lg font-semibold text-g">{r.title}</span>
                {r.badge && (
                  <span className="rounded-full bg-o/15 px-2.5 py-0.5 text-[11px] font-bold text-o2">
                    {r.badge}
                  </span>
                )}
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    r.active ? "bg-mint text-g" : "bg-mist text-mut"
                  }`}
                >
                  {r.active ? "Active on site" : "Inactive"}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-sm text-mut">{r.description}</p>
              {r.ends_at && (
                <p className="mt-1 text-xs text-mut">
                  Ends: <b>{new Date(r.ends_at).toLocaleDateString("en-NG")}</b>
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleActive(r)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  r.active
                    ? "bg-mist text-g hover:bg-line"
                    : "bg-g text-white hover:bg-g2"
                }`}
              >
                {r.active ? "Pause" : "Activate"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(r)}
                aria-label={`Edit ${r.title}`}
                className="rounded p-2 text-g hover:bg-mist"
              >
                <Pencil size={17} />
              </button>
              <button
                type="button"
                onClick={() => remove(r)}
                aria-label={`Delete ${r.title}`}
                className="rounded p-2 text-mut hover:bg-mist hover:text-red-700"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PromoEditor({ promo, onDone }) {
  const isNew = !promo.id;
  const [f, setF] = useState({
    title: promo.title ?? "",
    badge: promo.badge ?? "Limited Offer",
    description: promo.description ?? "",
    cta_label: promo.cta_label ?? "Claim Offer",
    cta_link: promo.cta_link ?? "/estates",
    ends_at: promo.ends_at ? promo.ends_at.slice(0, 10) : "",
    image_path: promo.image_path ?? "",
    active: promo.active ?? true,
  });
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState("");

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg("Uploading promo image...");
    try {
      const path = await uploadPromoImage(file);
      set("image_path", path);
      setMsg("Promo image uploaded. Remember to save.");
    } catch (err) {
      setMsg("Image upload failed: " + err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.title.trim() || !f.description.trim()) {
      setMsg("Title and description are required.");
      return;
    }
    setBusy(true);
    setMsg("");

    if (f.active) {
      await supabase
        .from("promos")
        .update({ active: false })
        .neq("id", promo.id ?? "00000000-0000-0000-0000-000000000000");
    }

    const row = {
      title: f.title.trim(),
      badge: f.badge.trim() || "Special Promo",
      description: f.description.trim(),
      cta_label: f.cta_label.trim() || "Learn More",
      cta_link: f.cta_link.trim() || "/estates",
      ends_at: f.ends_at || null,
      image_path: f.image_path || null,
      active: f.active,
    };

    const { error } = isNew
      ? await supabase.from("promos").insert(row)
      : await supabase.from("promos").update(row).eq("id", promo.id);

    setBusy(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    onDone();
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl text-g">{isNew ? "New promo" : "Edit promo"}</h1>
        <button type="button" onClick={onDone} className="font-semibold text-g hover:text-o2">
          Back to promos
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <form onSubmit={save} className="space-y-4 rounded-xl bg-white p-6 ring-1 ring-line lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold sm:col-span-2">
              Promo headline *
              <input
                required
                value={f.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. 10% Off Outright Plot Purchases in Karshi"
                className={field}
              />
            </label>
            <label className="block text-xs font-semibold">
              Badge label
              <input
                value={f.badge}
                onChange={(e) => set("badge", e.target.value)}
                placeholder="Limited Offer"
                className={field}
              />
            </label>
            <label className="block text-xs font-semibold">
              Expiry date (optional)
              <input
                type="date"
                value={f.ends_at}
                onChange={(e) => set("ends_at", e.target.value)}
                className={field}
              />
            </label>
          </div>

          <label className="block text-xs font-semibold">
            Promo details *
            <textarea
              required
              rows="3"
              value={f.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Explain the discount, bonus, or deadline..."
              className={field}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold">
              Button text
              <input
                value={f.cta_label}
                onChange={(e) => set("cta_label", e.target.value)}
                placeholder="Book Inspection"
                className={field}
              />
            </label>
            <label className="block text-xs font-semibold">
              Button destination
              <input
                value={f.cta_link}
                onChange={(e) => set("cta_link", e.target.value)}
                placeholder="/estates or #inspection or #calculator"
                className={field}
              />
              <span className="mt-1 block text-[11px] font-normal text-mut">
                Use <code>#inspection</code>, <code>#calculator</code>, or a path like <code>/estates/keystone</code>.
              </span>
            </label>
          </div>

          <div className="rounded-lg border border-dashed border-line bg-cream/60 p-4">
            <p className="text-xs font-semibold text-ink">Promo image (optional)</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-sage px-3.5 py-2 text-xs font-bold text-g transition hover:bg-mint">
                <ImagePlus size={15} />
                <span>{uploading ? "Uploading..." : f.image_path ? "Replace image" : "Upload image"}</span>
                <input type="file" accept="image/*" disabled={uploading} onChange={handleImage} className="hidden" />
              </label>
              {f.image_path && (
                <button
                  type="button"
                  onClick={() => set("image_path", "")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                >
                  <X size={14} /> Remove image
                </button>
              )}
            </div>
          </div>

          <label className="flex items-center gap-3 pt-1 text-sm font-semibold text-g">
            <input
              type="checkbox"
              checked={f.active}
              onChange={(e) => set("active", e.target.checked)}
              className="h-5 w-5 accent-[#0f3a28]"
            />
            Activate immediately (pauses any other active promo)
          </label>

          {msg && <p className="rounded-md bg-mist p-3 text-sm text-g">{msg}</p>}
          <button disabled={busy} className={btn}>
            {busy ? "Saving..." : "Save promo"}
          </button>
        </form>

        {/* Live Preview */}
        <div className="lg:col-span-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-mut">Live Popup Preview</p>
          <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-line">
            {f.image_path ? (
              <div className="relative h-44 w-full bg-g">
                <img
                  src={imageUrl(f.image_path)}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-o px-3 py-1 text-xs font-bold text-white">
                    <Sparkles size={12} /> {f.badge || "Special Promo"}
                  </span>
                  <h3 className="mt-2 font-serif text-xl">{f.title || "Your promo headline"}</h3>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-[#072719] via-g to-g2 p-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-o px-3 py-1 text-xs font-bold text-white">
                  <Sparkles size={12} /> {f.badge || "Special Promo"}
                </span>
                <h3 className="mt-3 font-serif text-2xl">{f.title || "Your promo headline"}</h3>
              </div>
            )}
            <div className="p-6">
              <p className="text-sm text-mut">
                {f.description || "Your promotional details will appear here."}
              </p>
              {f.ends_at && (
                <p className="mt-3 text-xs font-semibold text-o2">
                  Valid until {new Date(f.ends_at).toLocaleDateString("en-NG")}
                </p>
              )}
              <span className="mt-5 block rounded-xl bg-o px-5 py-3 text-center text-sm font-bold text-white">
                {f.cta_label || "Learn More"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
