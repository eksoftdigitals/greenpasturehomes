import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Calculator,
  Calendar,
  Check,
  Compass,
  Download,
  ExternalLink,
  Heart,
  Images,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { FadeUp, StaggerGrid, StaggerItem } from "../components/Motion.jsx";
import { PaymentCalculatorWidget } from "../components/PaymentCalculatorModal.jsx";
import { useModals } from "../components/ModalContext.jsx";
import { useFavorites } from "../components/FavoritesContext.jsx";
import useEstates, { useEstatesLoading } from "../hooks/useEstates.js";
import { EMAIL, HEAD_OFFICE, PHONE } from "../data/site.js";
import { supabase, estateImageUrl, imageUrl } from "../lib/supabase.js";
import { openWhatsApp } from "../lib/whatsapp.js";
import { trackEvent } from "../lib/analytics.js";

function downloadBrochure(e) {
  const rows = e.options
    .map(
      (o) =>
        `<tr><td>${o.size || "Standard"}</td><td>${o.type}</td><td><strong>${o.price}</strong></td></tr>`
    )
    .join("");
  const amenities = e.amenities.map((a) => `<li>${a}</li>`).join("");
  const landmarks = (e.landmarks || []).map((l) => `<li>${l}</li>`).join("");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${e.name} — Fact Sheet | Greenpasture Homes</title>
<style>
  body{font-family:system-ui,-apple-system,sans-serif;color:#13221a;max-width:780px;margin:40px auto;padding:0 24px;line-height:1.6}
  .hdr{background:#0b3b27;color:#fff;padding:28px;border-radius:12px}
  .hdr h1{margin:6px 0 4px;font-size:28px}
  .badge{display:inline-block;background:#f28c28;color:#fff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:999px}
  h2{color:#0b3b27;margin-top:28px;border-bottom:2px solid #dce7de;padding-bottom:6px;font-size:18px}
  table{width:100%;border-collapse:collapse;margin-top:12px}
  th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #dce7de}
  th{background:#eaf3ec;color:#0b3b27;font-size:13px}
  ul{columns:2;gap:24px;padding-left:18px}
  .ftr{margin-top:36px;padding:18px;background:#f6f9f4;border-left:4px solid #166542;font-size:13px}
</style>
</head>
<body>
  <div class="hdr">
    <span class="badge">${e.state} · ${e.title || "CofO & RofO"}</span>
    <h1>${e.name}</h1>
    <p style="margin:0;opacity:.88">${e.location} — ${e.tagline}</p>
  </div>
  ${e.note ? `<p style="margin-top:18px">${e.note}</p>` : ""}
  <h2>Available ${e.kind === "plot" ? "Plot Sizes & Prices" : "Units & Prices"}</h2>
  <table><thead><tr><th>Size</th><th>Description</th><th>Price</th></tr></thead><tbody>${rows}</tbody></table>
  <h2>Estate Amenities & Features</h2>
  <ul>${amenities}</ul>
  ${landmarks ? `<h2>Nearby Landmarks</h2><ul>${landmarks}</ul>` : ""}
  <div class="ftr">
    <strong>Greenpasture Homes (RC: 1138175)</strong><br/>
    Phone / WhatsApp: ${PHONE} · Email: ${EMAIL}<br/>
    Head Office: ${HEAD_OFFICE}
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.slug}-fact-sheet.html`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function EstateDetail() {
  const { openInspection, openCalculator } = useModals();
  const { isFavorite, toggleFavorite } = useFavorites();
  const ESTATES = useEstates();
  const loading = useEstatesLoading();
  const { slug } = useParams();
  const e = ESTATES.find((x) => x.slug === slug);

  const [photos, setPhotos] = useState([]);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!supabase || !e) return;
    const keyword = e.name.replace(/estate/i, "").trim().toLowerCase();
    supabase
      .from("gallery_images")
      .select("id,title,category,path")
      .order("sort", { ascending: true })
      .then(({ data }) => {
        if (!data) return;
        const matched = data.filter((item) => {
          const cat = (item.category || "").toLowerCase();
          return cat.includes(keyword) || cat.includes(e.slug.toLowerCase());
        });
        setPhotos(matched.slice(0, 6));
      });
  }, [e]);

  if (!e && loading) return <p className="px-5 py-32 text-center text-mut">Loading...</p>;

  if (!e) {
    return (
      <div className="px-5 py-32 text-center">
        <SeoHead title="Estate not found" />
        <h1 className="text-3xl text-g">Estate not found</h1>
        <Link to="/estates" className="mt-4 inline-block font-semibold text-o2">
          Back to all estates
        </Link>
      </div>
    );
  }

  const saved = isFavorite(e.slug);
  const unit = e.kind === "plot" ? "plot" : "unit";
  const mapQuery = encodeURIComponent(e.mapQuery || e.location);
  const cover = estateImageUrl(e.cover_path);
  const videoUrl =
    e.videoUrl ||
    e.video_url ||
    (e.slug === "gateway" ? "https://player.vimeo.com/video/1206765897?title=0&byline=0&portrait=0" : null);

  const estateLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: e.name,
    description: `${e.name} in ${e.location}. ${e.tagline}`,
    url: `https://greenpasturehomes.com/estates/${e.slug}`,
    ...(cover ? { image: cover } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: e.location,
      addressRegion: e.state,
      addressCountry: "NG",
    },
  };

  return (
    <>
      <SeoHead
        title={e.name}
        description={`${e.name} in ${e.location}. ${e.tagline} Starting from ${e.options[0]?.price} per ${unit}.`}
        keywords={`${e.name}, ${e.location}, ${e.state} real estate, Greenpasture Homes`}
        image={cover || undefined}
        jsonLd={estateLd}
      />
      <PageHead
        badge={`${e.state} · ${e.kind === "plot" ? "Serviced Plots" : "Ready Units"}`}
        hero={[e.slug, "estates"]}
        title={e.name}
      >
        {e.tagline}
      </PageHead>

      <section className="mx-auto max-w-6xl px-5 py-14">
        {cover && (
          <FadeUp className="mb-8 overflow-hidden rounded-2xl shadow-sm ring-1 ring-line">
            <img src={cover} alt={`${e.name}`} className="h-64 w-full object-cover md:h-96" />
          </FadeUp>
        )}

        <FadeUp className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-line">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex items-center gap-2 font-medium text-g">
                <MapPin size={18} className="text-g2" />
                {e.location}
              </p>
              {e.title && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-bold text-g">
                  <ShieldCheck size={14} className="text-g2" />
                  {e.title}
                </span>
              )}
            </div>
            {e.note && <p className="mt-2 max-w-2xl text-sm text-mut">{e.note}</p>}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => toggleFavorite(e.slug)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                saved ? "bg-mint text-g" : "border border-line bg-white text-mut hover:text-g"
              }`}
              aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
            >
              <Heart size={16} className={saved ? "fill-o text-o" : ""} />
              {saved ? "Saved" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                trackEvent("brochure_download", { estate: e.slug });
                downloadBrochure(e);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-bold text-g transition hover:bg-sage"
            >
              <Download size={16} /> Fact sheet
            </button>
            <button
              type="button"
              onClick={() => openCalculator(e)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sage px-4 py-2.5 text-sm font-bold text-g transition hover:bg-mint"
            >
              <Calculator size={16} /> Payment plan
            </button>
            <button
              type="button"
              onClick={() => openInspection(e.slug)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-o px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-o/20 transition hover:bg-o2"
            >
              <Calendar size={16} /> Book inspection
            </button>
          </div>
        </FadeUp>

        <FadeUp delay={0.05}>
          <h2 className="mt-12 text-2xl text-g md:text-3xl">
            {e.kind === "plot" ? "Plot sizes and prices" : "Units and prices"}
          </h2>
        </FadeUp>
        <StaggerGrid className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {e.options.map((o) => (
            <StaggerItem key={`${o.size ?? ""}-${o.type}-${o.price}`}>
              <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg">
                <div>
                  {o.size && <p className="font-serif text-3xl text-g">{o.size}</p>}
                  <p className={o.size ? "mt-1.5 text-mut" : "font-serif text-xl text-g"}>{o.type}</p>
                </div>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-2xl font-bold text-o2">
                    {o.price}{" "}
                    <span className="text-sm font-normal text-mut">per {unit}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openWhatsApp(
                        `Hello Greenpasture Homes, I'm interested in ${e.name} (${o.size ? o.size + " — " : ""}${o.type} at ${o.price} per ${unit}). Please share availability and next steps.`,
                        { source: "estate_option", estate: e.slug, option: o.size || o.type }
                      )
                    }
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-g2 hover:text-o2"
                  >
                    <MessageCircle size={14} /> Enquire on WhatsApp
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {videoUrl && (
          <FadeUp className="mt-12 overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line md:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-g2">
                  <PlayCircle size={14} /> Estate Video Tour
                </span>
                <h2 className="mt-1 text-2xl text-g">Inside {e.name}</h2>
              </div>
              <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-g">
                {e.location}
              </span>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-g ring-1 ring-line">
              <iframe
                src={videoUrl}
                title={`${e.name} video overview`}
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </FadeUp>
        )}

        {photos.length > 0 && (
          <FadeUp className="mt-14">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-g2">
                  <Images size={14} /> Site Progress
                </span>
                <h2 className="mt-1 text-2xl text-g md:text-3xl">{e.name} gallery</h2>
              </div>
              <Link to="/gallery" className="text-sm font-semibold text-o2 hover:underline">
                Full gallery
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
              {photos.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightbox(img)}
                  className="group overflow-hidden rounded-xl bg-mist ring-1 ring-line"
                >
                  <img
                    src={imageUrl(img.path)}
                    alt={img.title || e.name}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </FadeUp>
        )}

        <FadeUp className="mt-14">
          <h2 className="text-2xl text-g md:text-3xl">What the estate includes</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {e.amenities.map((a) => (
              <li key={a} className="flex items-start gap-2.5 rounded-xl bg-white px-4 py-3 text-sm text-ink ring-1 ring-line">
                <Check size={18} className="mt-0.5 shrink-0 text-g3" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </FadeUp>

        {/* Location & Landmarks */}
        <FadeUp className="mt-14 grid gap-6 rounded-2xl bg-white p-6 ring-1 ring-line md:grid-cols-12 md:p-8">
          <div className="md:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-g2">
              <Compass size={14} /> Location & Access
            </span>
            <h2 className="mt-1.5 text-2xl text-g">Nearby landmarks</h2>
            <p className="mt-2 text-sm text-mut">{e.location}</p>
            {e.landmarks?.length > 0 && (
              <ul className="mt-4 space-y-2.5">
                {e.landmarks.map((lm) => (
                  <li key={lm} className="flex items-start gap-2.5 text-sm text-ink">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-o" />
                    <span>{lm}</span>
                  </li>
                ))}
              </ul>
            )}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-o2 hover:underline"
            >
              Open in Google Maps <ExternalLink size={14} />
            </a>
          </div>
          <div className="overflow-hidden rounded-xl ring-1 ring-line md:col-span-7">
            <iframe
              title={`${e.name} location map`}
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full border-0 md:h-full md:min-h-[260px]"
            />
          </div>
        </FadeUp>

        <FadeUp className="mt-14 rounded-2xl bg-sage/70 p-6 ring-1 ring-line md:p-8">
          <h2 className="mb-5 text-2xl text-g">Calculate your {e.name} payment plan</h2>
          <PaymentCalculatorWidget initialEstate={e} />
        </FadeUp>

        <FadeUp className="mt-16 border-t border-line pt-10">
          <h2 className="text-2xl text-g">Other estates</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {ESTATES.filter((x) => x.slug !== e.slug).map((x) => (
              <Link
                key={x.slug}
                to={`/estates/${x.slug}`}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-g ring-1 ring-line transition hover:bg-sage hover:text-o2"
              >
                {x.name}
              </Link>
            ))}
          </div>
        </FadeUp>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 text-white"
          >
            <X size={28} />
          </button>
          <img
            src={imageUrl(lightbox.path)}
            alt={lightbox.title || e.name}
            className="max-h-[85vh] w-auto rounded-lg"
            onClick={(ev) => ev.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
