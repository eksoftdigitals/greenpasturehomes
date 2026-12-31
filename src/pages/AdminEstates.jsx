import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { supabase, estateImageUrl } from "../lib/supabase.js";
import { clearEstatesCache } from "../hooks/useEstates.js";

const field = "w-full rounded-md border border-line bg-white px-3.5 py-3 outline-none focus:border-g2 focus:ring-2 focus:ring-g2/20";
const btn = "inline-flex items-center gap-2 rounded-md bg-g px-5 py-2.5 font-bold text-white transition hover:bg-g2 disabled:opacity-60";
const tool = "rounded p-2 text-g transition hover:bg-mist disabled:opacity-40";
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function uploadCover(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / bmp.width);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((res) => c.toBlob(res, "image/webp", 0.82));
  const path = `covers/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, "")) || "estate"}.webp`;
  const { error } = await supabase.storage.from("estates").upload(path, blob, { contentType: "image/webp" });
  if (error) throw error;
  return path;
}

export default function AdminEstates() {
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);

  const load = useCallback(
    () => supabase.from("estates").select("*").order("sort").order("name").then(({ data }) => setRows(data ?? [])),
    []
  );
  useEffect(() => { load(); }, [load]);

  const remove = async (r) => {
    if (!window.confirm(`Delete "${r.name}"? This cannot be undone.`)) return;
    await supabase.from("estates").delete().eq("id", r.id);
    clearEstatesCache();
    load();
  };

  if (editing) return <Editor estate={editing} onDone={() => { setEditing(null); load(); }} />;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl text-g">Estates</h1>
        <button className={btn} onClick={() => setEditing({})}><Plus size={18} />New estate</button>
      </div>
      {!rows && <p className="mt-8 text-mut">Loading...</p>}
      <ul className="mt-8 space-y-3">
        {rows?.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-4 ring-1 ring-line">
            <div className="flex items-center gap-4">
              {r.cover_path
                ? <img src={estateImageUrl(r.cover_path)} alt="" className="h-14 w-20 rounded object-cover" />
                : <div className="h-14 w-20 rounded bg-linear-to-br from-g2 to-g" aria-hidden="true" />}
              <div>
                <p className="font-semibold text-g">{r.name}{r.featured && <span className="ml-2 rounded bg-o px-2 py-0.5 text-xs text-white">Featured</span>}</p>
                <p className="text-sm text-mut">
                  {r.location} · {r.kind === "plot" ? "Plots" : "Units"} ·{" "}
                  <span className={r.published ? "text-g2" : "text-o2"}>{r.published ? "Published" : "Hidden"}</span>
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className={tool} onClick={() => setEditing(r)} aria-label={`Edit ${r.name}`}><Pencil size={18} /></button>
              <button className={tool} onClick={() => remove(r)} aria-label={`Delete ${r.name}`}><Trash2 size={18} /></button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Editor({ estate, onDone }) {
  const isNew = !estate.id;
  const [f, setF] = useState({
    name: estate.name ?? "",
    slug: estate.slug ?? "",
    location: estate.location ?? "",
    state: estate.state ?? "Abuja",
    kind: estate.kind ?? "plot",
    title: estate.title ?? "",
    landmarks: (estate.landmarks ?? []).join("\n"),
    map_query: estate.map_query ?? "",
    video_url: estate.video_url ?? "",
    tagline: estate.tagline ?? "",
    note: estate.note ?? "",
    options: estate.options?.length ? estate.options : [{ size: "", type: "", price: "" }],
    amenities: (estate.amenities ?? []).join("\n"),
    cover_path: estate.cover_path ?? "",
    featured: estate.featured ?? false,
    published: estate.published ?? true,
    sort: estate.sort ?? 100,
  });
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setName = (v) => setF((p) => ({ ...p, name: v, slug: slugTouched ? p.slug : slugify(v) }));
  const setOpt = (i, k, v) => set("options", f.options.map((o, j) => (j === i ? { ...o, [k]: v } : o)));
  const addOpt = () => set("options", [...f.options, { size: "", type: "", price: "" }]);
  const delOpt = (i) => set("options", f.options.filter((_, j) => j !== i));

  const addCover = async (file) => {
    if (!file) return;
    setMsg("Uploading cover...");
    try { set("cover_path", await uploadCover(file)); setMsg("Cover picture added. Remember to save."); }
    catch (e) { setMsg("Upload failed: " + e.message); }
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.slug.trim() || !f.location.trim()) { setMsg("Name, slug and location are required."); return; }
    const options = f.options
      .filter((o) => o.type.trim() && o.price.trim())
      .map((o) => (f.kind === "plot" && o.size?.trim() ? { size: o.size.trim(), type: o.type.trim(), price: o.price.trim() } : { type: o.type.trim(), price: o.price.trim() }));
    if (!options.length) { setMsg("Add at least one option with a type and a price."); return; }
    setBusy(true);
    setMsg("");
    if (f.featured) {
      await supabase.from("estates").update({ featured: false }).neq("id", estate.id ?? "00000000-0000-0000-0000-000000000000");
    }
    const row = {
      name: f.name.trim(),
      slug: f.slug.trim(),
      location: f.location.trim(),
      title: f.title.trim() || null,
      landmarks: f.landmarks.split("\n").map((s) => s.trim()).filter(Boolean),
      map_query: f.map_query.trim() || null,
      video_url: f.video_url.trim() || null,
      state: f.state.trim() || "Abuja",
      kind: f.kind,
      tagline: f.tagline.trim(),
      note: f.note.trim() || null,
      options,
      amenities: f.amenities.split("\n").map((s) => s.trim()).filter(Boolean),
      cover_path: f.cover_path || null,
      featured: f.featured,
      published: f.published,
      sort: Number(f.sort) || 0,
    };
    const { error } = isNew ? await supabase.from("estates").insert(row) : await supabase.from("estates").update(row).eq("id", estate.id);
    setBusy(false);
    if (error) { setMsg(error.code === "23505" ? "That slug is already used by another estate. Change it." : error.message); return; }
    clearEstatesCache();
    onDone();
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <form onSubmit={save} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl text-g">{isNew ? "New estate" : "Edit estate"}</h1>
          <button type="button" onClick={onDone} className="font-semibold text-g hover:text-o2">Back to estates</button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Estate name<input required value={f.name} onChange={(e) => setName(e.target.value)} className={field} /></label>
          <label className="block text-sm font-semibold">Page address (slug)
            <input required value={f.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} className={field} />
            <span className="mt-1 block text-xs font-normal text-mut">Appears as /estates/{f.slug || "your-slug"}</span>
          </label>
          <label className="block text-sm font-semibold">Location<input required value={f.location} onChange={(e) => set("location", e.target.value)} placeholder="Karshi, Abuja" className={field} /></label>
          <label className="block text-sm font-semibold">State
            <input list="states" value={f.state} onChange={(e) => set("state", e.target.value)} className={field} />
            <datalist id="states"><option value="Abuja" /><option value="Ogun" /></datalist>
          </label>
          <label className="block text-sm font-semibold">What is sold
            <select value={f.kind} onChange={(e) => set("kind", e.target.value)} className={field}>
              <option value="plot">Plots (priced per plot, with sizes)</option>
              <option value="unit">Ready units (priced per unit)</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">Display order (smaller shows first)<input type="number" value={f.sort} onChange={(e) => set("sort", e.target.value)} className={field} /></label>
        </div>

        <label className="block text-sm font-semibold">Tagline<input value={f.tagline} onChange={(e) => set("tagline", e.target.value)} className={field} /></label>
        <label className="block text-sm font-semibold">Note (optional, shown on the estate page)
          <textarea rows="2" value={f.note} onChange={(e) => set("note", e.target.value)} className={field} />
        </label>
        <label className="block text-sm font-semibold">Title status (for example "CofO & RofO")
        <input value={f.title} onChange={(e) => set("title", e.target.value)} className={field} />
        </label>
        <label className="block text-sm font-semibold">Nearby landmarks (one per line)
        <textarea rows="4" value={f.landmarks} onChange={(e) => set("landmarks", e.target.value)} className={field} />
        </label>
        <label className="block text-sm font-semibold">Map search text (what Google Maps should look up)
        <input value={f.map_query} onChange={(e) => set("map_query", e.target.value)} placeholder="Karshi, Abuja, Nigeria" className={field} />
        </label>
        <label className="block text-sm font-semibold">Video embed URL (Vimeo / YouTube embed link, optional)
          <input value={f.video_url} onChange={(e) => set("video_url", e.target.value)} placeholder="https://player.vimeo.com/video/..." className={field} />
        </label>

        <div>
          <p className="text-sm font-semibold">Cover picture</p>
          {f.cover_path && <img src={estateImageUrl(f.cover_path)} alt="" className="mt-2 h-40 rounded-lg object-cover" />}
          <input type="file" accept="image/*" onChange={(e) => addCover(e.target.files[0])} className="mt-2 block text-sm" />
        </div>

        <div>
          <p className="text-sm font-semibold">{f.kind === "plot" ? "Plot sizes and prices" : "Units and prices"}</p>
          <p className="text-xs text-mut">Write prices like the existing ones, for example ₦20m or ₦4.5m.</p>
          <div className="mt-3 space-y-3">
            {f.options.map((o, i) => (
              <div key={i} className="grid items-end gap-3 rounded-lg bg-white p-3 ring-1 ring-line sm:grid-cols-12">
                {f.kind === "plot" && (
                  <label className="text-xs font-semibold sm:col-span-2">Size<input value={o.size ?? ""} onChange={(e) => setOpt(i, "size", e.target.value)} placeholder="300 sqm" className={field} /></label>
                )}
                <label className={`text-xs font-semibold ${f.kind === "plot" ? "sm:col-span-6" : "sm:col-span-8"}`}>Type<input value={o.type} onChange={(e) => setOpt(i, "type", e.target.value)} placeholder="4-bedroom terrace duplex" className={field} /></label>
                <label className="text-xs font-semibold sm:col-span-3">Price<input value={o.price} onChange={(e) => setOpt(i, "price", e.target.value)} placeholder="₦20m" className={field} /></label>
                <button type="button" onClick={() => delOpt(i)} className={`${tool} sm:col-span-1`} aria-label="Remove this option"><X size={18} /></button>
              </div>
            ))}
          </div>
          <button type="button" onClick={addOpt} className="mt-3 inline-flex items-center gap-1.5 font-semibold text-o2"><Plus size={16} />Add another option</button>
        </div>

        <label className="block text-sm font-semibold">What the estate includes (one item per line)
          <textarea rows="8" value={f.amenities} onChange={(e) => set("amenities", e.target.value)} className={field} />
        </label>

        <div className="space-y-2">
          <label className="flex items-center gap-3 font-semibold text-g">
            <input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} className="h-5 w-5 accent-[#0f3a28]" />
            Featured on the homepage (only one estate can be featured)
          </label>
          <label className="flex items-center gap-3 font-semibold text-g">
            <input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} className="h-5 w-5 accent-[#0f3a28]" />
            Published (untick to hide it from the website)
          </label>
        </div>

        {msg && <p role="status" className="rounded-md bg-mist p-3 text-sm text-g">{msg}</p>}
        <button disabled={busy} className={btn}>{busy ? "Saving..." : "Save estate"}</button>
      </form>
    </div>
  );
}