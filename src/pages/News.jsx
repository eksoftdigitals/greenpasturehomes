import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import AlertSignup from "../components/AlertSignup.jsx";
import { supabase, blogImageUrl } from "../lib/supabase.js";

const fmt = (d) => new Date(d).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" });

export default function News() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [cat, setCat] = useState("All");

  useEffect(() => {
    if (!supabase) { setStatus("config"); return; }
    supabase
      .from("posts")
      .select("slug,title,excerpt,cover_path,categories,external_url,body,published_at")
      .order("published_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) { setStatus("error"); return; }
        setPosts(data);
        setStatus("ready");
      });
  }, []);

  const cats = useMemo(() => ["All", ...new Set(posts.flatMap((p) => p.categories))], [posts]);
  const list = posts.filter((p) => cat === "All" || p.categories.includes(cat));
  const count = (c) => posts.filter((p) => p.categories.includes(c)).length;

  return (
    <>
      <SeoHead
        title="News & Blog"
        description="Project updates, press coverage, and real estate investment advice from Greenpasture Homes."
      />
      <PageHead title="News and events" hero="news">Project updates, press coverage and advice for buyers and investors.</PageHead>
      <section className="mx-auto max-w-6xl px-5 py-14">
        {status === "loading" && (
          <div aria-busy="true" aria-label="Loading posts">
            <div className="mb-8 flex flex-wrap gap-2">
              {[72, 110, 128, 96].map((w, idx) => (
                <div
                  key={idx}
                  style={{ width: `${w}px` }}
                  className="h-10 animate-pulse rounded-full bg-mist"
                />
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-line md:col-span-2 md:flex-row">
                <div className="min-h-52 animate-pulse bg-mist md:w-2/5" />
                <div className="flex flex-1 flex-col space-y-3 p-6">
                  <div className="h-4 w-32 animate-pulse rounded bg-mist" />
                  <div className="h-7 w-4/5 animate-pulse rounded bg-mist" />
                  <div className="h-4 w-full animate-pulse rounded bg-mist" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-mist" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-20 animate-pulse rounded bg-mist" />
                    <div className="h-6 w-24 animate-pulse rounded bg-mist" />
                  </div>
                </div>
              </div>
              {[0, 1].map((idx) => (
                <div key={idx} className="flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-line">
                  <div className="h-40 animate-pulse bg-mist" />
                  <div className="flex flex-1 flex-col space-y-3 p-6">
                    <div className="h-4 w-28 animate-pulse rounded bg-mist" />
                    <div className="h-6 w-3/4 animate-pulse rounded bg-mist" />
                    <div className="h-4 w-full animate-pulse rounded bg-mist" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-mist" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {status === "config" && <p className="rounded-md bg-mist p-4 text-g">News is not connected yet. Add your Supabase URL and anon key to the .env file and restart the dev server.</p>}
        {status === "error" && <p className="rounded-md bg-mist p-4 text-g">Posts could not be loaded. Refresh the page, or contact us if it keeps happening.</p>}
        {status === "ready" && posts.length === 0 && <p className="text-mut">No posts have been published yet.</p>}
        {status === "ready" && posts.length > 0 && (
          <>
            <div className="mb-8 flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`rounded-full border-2 border-g px-5 py-2 font-semibold transition ${cat === c ? "bg-g text-white" : "text-g hover:bg-g/10"}`}>
                  {c}{c !== "All" && <span className="ml-1.5 text-sm opacity-70">{count(c)}</span>}
                </button>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {list.map((p, i) => {
                const featured = i === 0 && cat === "All";
                const cover = blogImageUrl(p.cover_path);
                return (
                  <article key={p.slug} className={`flex flex-col overflow-hidden rounded-lg bg-white ring-1 ring-line ${featured ? "md:col-span-2 md:flex-row" : ""}`}>
                    {cover
                      ? <img src={cover} alt="" loading="lazy" className={`object-cover ${featured ? "min-h-52 md:w-2/5" : "h-40 w-full"}`} />
                      : <div className={`bg-linear-to-br from-g2 to-g ${featured ? "min-h-52 md:w-2/5" : "h-40"}`} aria-hidden="true" />}
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-sm text-mut"><time dateTime={p.published_at}>{fmt(p.published_at)}</time></p>
                      <h2 className="mt-2 text-xl text-g md:text-2xl">{p.title}</h2>
                      <p className="mt-3 text-mut">{p.excerpt}</p>
                      <p className="mt-4 flex flex-wrap gap-2">{p.categories.map((c) => <span key={c} className="rounded bg-mist px-2.5 py-1 text-xs font-semibold text-g">{c}</span>)}</p>
                      {p.body
                        ? <Link to={`/news/${p.slug}`} className="mt-5 font-semibold text-o2 hover:underline">Read the full article</Link>
                        : p.external_url && <a href={p.external_url} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-o2 hover:underline">Read the full article <ExternalLink size={15} /></a>}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
        <AlertSignup variant="card" source="news_page" />
      </section>
    </>
  );
}