import { useCallback, useEffect, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { supabase, imageUrl } from "../lib/supabase.js";

const CATEGORIES = [
  "Estate Overview",
  "Fidelity Estate Phase 1",
  "Fidelity Annex Estate",
  "Fidelity Estate Phase 2",
  "Keystone Estate",
  "Access Estate",
  "Diamond Estate",
  "Green City Estate",
  "FHA Gateway Estate",
];

const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function shrink(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / bmp.width);
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob(res, "image/webp", 0.82));
}

export default function AdminGallery() {
  const [items, setItems] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Estate Overview");
  const [sort, setSort] = useState(100);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("gallery_images")
      .select("id,title,category,path,sort,created_at")
      .order("sort", { ascending: true })
      .order("created_at", { ascending: false });
    setItems(data ?? []);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMsg("Compressing and uploading...");
    try {
      const blob = await shrink(file);
      const path = `uploads/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, "")) || "photo"}.webp`;
      const { error: upErr } = await supabase.storage
        .from("gallery")
        .upload(path, blob, { contentType: "image/webp" });
      if (upErr) throw upErr;

      const { error: dbErr } = await supabase.from("gallery_images").insert({
        title: title.trim() || file.name.replace(/\.[^.]+$/, ""),
        category,
        path,
        sort: Number(sort) || 100,
      });
      if (dbErr) throw dbErr;

      setTitle("");
      setMsg("Photo added to gallery.");
      load();
    } catch (err) {
      setMsg("Upload failed: " + err.message);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete "${item.title || item.category}"?`)) return;
    await supabase.from("gallery_images").delete().eq("id", item.id);
    if (item.path) {
      await supabase.storage.from("gallery").remove([item.path]);
    }
    load();
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl text-g">Gallery</h1>
      <p className="mt-1 text-sm text-mut">
        Upload site progress photos. Photos whose category matches an estate name also appear on that estate&apos;s detail page.
      </p>

      <div className="mt-6 grid gap-4 rounded-xl bg-white p-5 ring-1 ring-line sm:grid-cols-4">
        <label className="text-xs font-semibold sm:col-span-2">
          Photo title (optional)
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Gatehouse construction progress"
            className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-g2"
          />
        </label>
        <label className="text-xs font-semibold">
          Category / Estate
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-g2"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-semibold">
          Sort order
          <input
            type="number"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="mt-1 w-full rounded-md border border-line px-3 py-2 text-sm outline-none focus:border-g2"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-4">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-g px-4 py-2.5 text-sm font-bold text-white transition hover:bg-g2">
            <ImagePlus size={16} />
            <span>{busy ? "Uploading..." : "Choose & upload photo"}</span>
            <input type="file" accept="image/*" disabled={busy} onChange={upload} className="hidden" />
          </label>
          {msg && <p className="text-xs font-semibold text-g2">{msg}</p>}
        </div>
      </div>

      {!items && <p className="mt-8 text-mut">Loading...</p>}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items?.map((img) => (
          <div key={img.id} className="overflow-hidden rounded-xl bg-white ring-1 ring-line">
            <img
              src={imageUrl(img.path)}
              alt={img.title || img.category}
              loading="lazy"
              className="h-44 w-full object-cover"
            />
            <div className="flex items-center justify-between gap-2 p-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-g">{img.title || "Untitled"}</p>
                <p className="truncate text-xs text-mut">{img.category}</p>
              </div>
              <button
                type="button"
                onClick={() => remove(img)}
                aria-label="Delete photo"
                className="rounded p-1.5 text-mut hover:bg-mist hover:text-red-700"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
