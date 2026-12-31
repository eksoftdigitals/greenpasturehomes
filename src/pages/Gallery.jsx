import { useCallback, useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { supabase, imageUrl } from "../lib/supabase.js";

const CATEGORIES = ["Access Estate", "Green City Estate", "Estate Overview", "Gateway Estate"];

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");
  const [cat, setCat] = useState("All Estates");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!supabase) { setStatus("config"); return; }
    supabase
      .from("gallery_images")
      .select("id,title,category,path")
      .order("sort", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) { setStatus("error"); return; }
        setItems(data);
        setStatus("ready");
      });
  }, []);

  // Calculate photo counts per category and build visible tabs
  const tabs = useMemo(() => {
    const counts = items.reduce((acc, item) => {
      if (item.category) {
        acc[item.category] = (acc[item.category] || 0) + 1;
      }
      return acc;
    }, {});

    const availableCategories = CATEGORIES
      .filter((c) => (counts[c] || 0) > 0)
      .map((c) => ({ name: c, count: counts[c] }));

    return [{ name: "All Estates", count: items.length }, ...availableCategories];
  }, [items]);

  const list = items.filter((i) => cat === "All Estates" || i.category === cat);
  const step = useCallback((d) => setOpen((o) => (o + d + list.length) % list.length), [list.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, step]);

  const current = open !== null ? list[open] : null;

  return (
    <>
      <SeoHead
        title="Gallery"
        description="Photos of Greenpasture Homes estates, site progress, and developments across Abuja and Ogun State."
      />
      <PageHead title="Gallery" hero="gallery">
        Our estates, site progress and events.
      </PageHead>
      <section className="mx-auto max-w-6xl px-5 py-14">
        {status === "loading" && (
          <div aria-busy="true" aria-label="Loading gallery">
            <div className="mb-8 flex flex-wrap gap-2">
              {[120, 140, 160, 135].map((w, idx) => (
                <div
                  key={idx}
                  style={{ width: `${w}px` }}
                  className="h-10 animate-pulse rounded-full bg-mist"
                />
              ))}
            </div>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {["h-64", "h-80", "h-56", "h-72", "h-60", "h-80"].map((height, idx) => (
                <div
                  key={idx}
                  className={`mb-4 w-full break-inside-avoid animate-pulse rounded-lg bg-mist ${height}`}
                />
              ))}
            </div>
          </div>
        )}

        {status === "config" && <p className="rounded-md bg-mist p-4 text-g">The gallery is not connected yet. Add your Supabase URL and anon key to the .env file and restart the dev server.</p>}
        {status === "error" && <p className="rounded-md bg-mist p-4 text-g">Photos could not be loaded. Refresh the page, or contact us if it keeps happening.</p>}
        {status === "ready" && items.length === 0 && <p className="text-mut">No photos have been added yet.</p>}

        {status === "ready" && items.length > 0 && (
          <>
            <div className="mb-8 flex flex-wrap gap-2">
              {tabs.map(({ name, count }) => (
                <button
                  key={name}
                  onClick={() => setCat(name)}
                  className={`rounded-full border-2 border-g px-5 py-2 font-semibold transition ${
                    cat === name ? "bg-g text-white" : "text-g hover:bg-g/10"
                  }`}
                >
                  {name} <span className="ml-1 text-sm opacity-80">({count})</span>
                </button>
              ))}
            </div>

            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {list.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setOpen(i)}
                  className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg bg-mist ring-1 ring-line"
                  aria-label={`Open photo: ${img.title || img.category}`}
                >
                  <img
                    src={imageUrl(img.path)}
                    alt={img.title || img.category}
                    loading="lazy"
                    decoding="async"
                    className="w-full transition hover:scale-[1.02]"
                  />
                </button>
              ))}
            </div>

            {list.length === 0 && <p className="text-mut">No photos in this category yet.</p>}
          </>
        )}
      </section>

      {current && (
        <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} className="absolute right-4 top-4 text-white" aria-label="Close"><X size={30} /></button>
          {list.length > 1 && <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 text-white" aria-label="Previous photo"><ChevronLeft size={40} /></button>}
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={imageUrl(current.path)} alt={current.title || current.category} className="max-h-[80vh] w-auto rounded" />
            <figcaption className="mt-3 text-center text-white">{current.title}<span className="block text-sm text-white/60">{current.category}</span></figcaption>
          </figure>
          {list.length > 1 && <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 text-white" aria-label="Next photo"><ChevronRight size={40} /></button>}
        </div>
      )}
    </>
  );
}
