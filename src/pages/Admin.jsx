import { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, LogOut, Pencil, Plus, Quote, Trash2 } from "lucide-react";
import { supabase, blogImageUrl } from "../lib/supabase.js";
import { md } from "./NewsPost.jsx";
import AdminEstates from "./AdminEstates.jsx";
import AdminEnquiries from "./AdminEnquiries.jsx";
import AdminGallery from "./AdminGallery.jsx";
import AdminPromos from "./AdminPromos.jsx";
import AdminSubscribers from "./AdminSubscribers.jsx";

const field = "w-full rounded-md border border-line bg-white px-3.5 py-3 outline-none focus:border-g2 focus:ring-2 focus:ring-g2/20";
const btn = "inline-flex items-center gap-2 rounded-md bg-g px-5 py-2.5 font-bold text-white transition hover:bg-g2 disabled:opacity-60";
const tool = "rounded p-2 text-g transition hover:bg-mist disabled:opacity-40";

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

async function uploadImage(file) {
  const blob = await shrink(file);
  const path = `posts/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, "")) || "image"}.webp`;
  const { error } = await supabase.storage.from("blog").upload(path, blob, { contentType: "image/webp" });
  if (error) throw error;
  return path;
}

const Shell = ({ children }) => <div className="mx-auto max-w-5xl px-5 py-12">{children}</div>;

export default function Admin() {
  const [session, setSession] = useState(undefined);
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    document.title = "Admin | Greenpasture Homes";
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    supabase.from("admins").select("user_id").maybeSingle().then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  if (!supabase) return <Shell><p className="text-mut">Supabase is not configured. Check your .env file.</p></Shell>;
  if (session === undefined || (session && isAdmin === null)) return <Shell><p className="text-mut">Loading...</p></Shell>;
  if (!session) return <Login />;
  if (!isAdmin)
    return (
      <Shell>
        <p className="text-g">This account is not an admin.</p>
        <button className={`${btn} mt-4`} onClick={() => supabase.auth.signOut()}>Sign out</button>
      </Shell>
    );
  return <Dashboard />;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErr(error.message);
    setBusy(false);
  };
  return (
    <Shell>
      <form onSubmit={submit} className="mx-auto max-w-sm space-y-4 rounded-lg bg-white p-7 ring-1 ring-line">
        <h1 className="text-2xl text-g">Admin sign in</h1>
        <label className="block text-sm font-semibold">Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={field} /></label>
        <label className="block text-sm font-semibold">Password<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={field} /></label>
        {err && <p role="alert" className="text-sm text-red-700">{err}</p>}
        <button disabled={busy} className={`${btn} w-full justify-center`}>{busy ? "Signing in..." : "Sign in"}</button>
      </form>
    </Shell>
  );
}

function Dashboard() {
  const [tab, setTab] = useState("posts");
  return (
    <>
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-5 pt-4">
          <div className="flex flex-wrap gap-2">
            {[
              ["posts", "Posts"],
              ["estates", "Estates"],
              ["gallery", "Gallery"],
              ["enquiries", "Enquiries"],
              ["subscribers", "Subscribers"],
              ["promos", "Promos"],
            ].map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`rounded-t-md px-5 py-2 font-semibold ${tab === k ? "bg-g text-white" : "text-g hover:bg-mist"}`}>{l}</button>
            ))}
          </div>
          <button
            className="mb-2 inline-flex items-center gap-2 rounded-md border border-g px-3.5 py-1.5 text-sm font-semibold text-g transition hover:bg-mist"
            onClick={() => supabase.auth.signOut()}
          >
            <LogOut size={15} />Sign out
          </button>
        </div>
      </div>
      {tab === "posts" && <Posts />}
      {tab === "estates" && <AdminEstates />}
      {tab === "gallery" && <AdminGallery />}
      {tab === "enquiries" && <AdminEnquiries />}
      {tab === "subscribers" && <AdminSubscribers />}
      {tab === "promos" && <AdminPromos />}
    </>
  );
}

function Posts() {
  const [posts, setPosts] = useState(null);
  const [editing, setEditing] = useState(null);

  const load = useCallback(
    () => supabase.from("posts").select("*").order("published_at", { ascending: false }).then(({ data }) => setPosts(data ?? [])),
    []
  );
  useEffect(() => { load(); }, [load]);

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    await supabase.from("posts").delete().eq("id", p.id);
    load();
  };

  if (editing)
    return (
      <Editor
        post={editing}
        known={[...new Set((posts ?? []).flatMap((p) => p.categories))]}
        onDone={() => { setEditing(null); load(); }}
      />
    );

  return (
    <Shell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl text-g">Posts</h1>
        <div className="flex gap-3">
          <button className={btn} onClick={() => setEditing({})}><Plus size={18} />New post</button>
          <button className="inline-flex items-center gap-2 rounded-md border-2 border-g px-4 py-2 font-semibold text-g" onClick={() => supabase.auth.signOut()}><LogOut size={16} />Sign out</button>
        </div>
      </div>
      {!posts && <p className="mt-8 text-mut">Loading...</p>}
      <ul className="mt-8 space-y-3">
        {posts?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white p-4 ring-1 ring-line">
            <div>
              <p className="font-semibold text-g">{p.title}</p>
              <p className="text-sm text-mut">
                {new Date(p.published_at).toLocaleDateString("en-NG")} ·{" "}
                <span className={p.published ? "text-g2" : "text-o2"}>{p.published ? "Published" : "Draft"}</span>
                {!p.body && p.external_url ? " · links to old site" : ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button className={tool} onClick={() => setEditing(p)} aria-label={`Edit ${p.title}`}><Pencil size={18} /></button>
              <button className={tool} onClick={() => remove(p)} aria-label={`Delete ${p.title}`}><Trash2 size={18} /></button>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Editor({ post, known, onDone }) {
  const isNew = !post.id;
  const [f, setF] = useState({
    title: post.title ?? "",
    slug: post.slug ?? "",
    excerpt: post.excerpt ?? "",
    body: post.body ?? "",
    cover_path: post.cover_path ?? "",
    categories: post.categories ?? [],
    external_url: post.external_url ?? "",
    published: post.published ?? false,
    date: (post.published_at ?? new Date().toISOString()).slice(0, 10),
  });
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [tab, setTab] = useState("write");
  const [newCat, setNewCat] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const ta = useRef(null);

  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const setTitle = (v) => setF((p) => ({ ...p, title: v, slug: slugTouched ? p.slug : slugify(v) }));
  const toggleCat = (c) => set("categories", f.categories.includes(c) ? f.categories.filter((x) => x !== c) : [...f.categories, c]);
  const cats = [...new Set([...known, ...f.categories])];

  const edit = (fn) => {
    const el = ta.current;
    const { text, from, to } = fn(f.body, el.selectionStart, el.selectionEnd);
    set("body", text);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(from, to); });
  };
  const wrap = (mark, ph) => edit((t, s, e) => {
    const sel = t.slice(s, e) || ph;
    return { text: t.slice(0, s) + mark + sel + mark + t.slice(e), from: s + mark.length, to: s + mark.length + sel.length };
  });
  const block = (prefix, ph) => edit((t, s, e) => {
    const sel = t.slice(s, e) || ph;
    const pre = s === 0 ? "" : "\n\n";
    const at = s + pre.length + prefix.length;
    return { text: t.slice(0, s) + pre + prefix + sel + "\n\n" + t.slice(e), from: at, to: at + sel.length };
  });
  const link = () => {
    const url = window.prompt("Link address (https://...)");
    if (!url) return;
    edit((t, s, e) => {
      const sel = t.slice(s, e) || "link text";
      return { text: t.slice(0, s) + `[${sel}](${url})` + t.slice(e), from: s + 1, to: s + 1 + sel.length };
    });
  };

  const addImage = async (file) => {
    if (!file) return;
    setMsg("Uploading picture...");
    try {
      const url = blogImageUrl(await uploadImage(file));
      const alt = "Describe this picture";
      edit((t, s, e) => {
        const pre = s === 0 ? "" : "\n\n";
        return { text: t.slice(0, s) + pre + `![${alt}](${url})` + "\n\n" + t.slice(e), from: s + pre.length + 2, to: s + pre.length + 2 + alt.length };
      });
      setMsg("Picture added. Replace the highlighted words with a short description of the picture.");
    } catch (e) {
      setMsg("Upload failed: " + e.message);
    }
  };
  const addCover = async (file) => {
    if (!file) return;
    setMsg("Uploading cover...");
    try { set("cover_path", await uploadImage(file)); setMsg("Cover picture added."); }
    catch (e) { setMsg("Upload failed: " + e.message); }
  };

  const save = async (e) => {
    e.preventDefault();
    if (!f.title.trim() || !f.slug.trim()) { setMsg("Title and slug are required."); return; }
    setBusy(true);
    setMsg("");
    const row = {
      title: f.title.trim(),
      slug: f.slug.trim(),
      excerpt: f.excerpt.trim(),
      body: f.body.trim() || null,
      cover_path: f.cover_path || null,
      categories: f.categories,
      external_url: f.external_url.trim() || null,
      published: f.published,
      published_at: new Date(`${f.date}T09:00:00+01:00`).toISOString(),
    };
    const { error } = isNew ? await supabase.from("posts").insert(row) : await supabase.from("posts").update(row).eq("id", post.id);
    setBusy(false);
    if (error) setMsg(error.code === "23505" ? "That slug is already used by another post. Change it." : error.message);
    else onDone();
  };

  const cover = blogImageUrl(f.cover_path);
  const writing = tab === "write";

  return (
    <Shell>
      <form onSubmit={save} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl text-g">{isNew ? "New post" : "Edit post"}</h1>
          <button type="button" onClick={onDone} className="font-semibold text-g hover:text-o2">Back to posts</button>
        </div>

        <label className="block text-sm font-semibold">Title<input required value={f.title} onChange={(e) => setTitle(e.target.value)} className={field} /></label>
        <label className="block text-sm font-semibold">Page address (slug)
          <input required value={f.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} className={field} />
          <span className="mt-1 block text-xs font-normal text-mut">Appears as /news/{f.slug || "your-slug"}</span>
        </label>
        <label className="block text-sm font-semibold">Summary (shown on the News page)
          <textarea rows="2" value={f.excerpt} onChange={(e) => set("excerpt", e.target.value)} className={field} />
        </label>

        <div>
          <p className="text-sm font-semibold">Cover picture</p>
          {cover && <img src={cover} alt="" className="mt-2 h-40 rounded-lg object-cover" />}
          <input type="file" accept="image/*" onChange={(e) => addCover(e.target.files[0])} className="mt-2 block text-sm" />
        </div>

        <div>
          <p className="text-sm font-semibold">Categories</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {cats.map((c) => (
              <button type="button" key={c} onClick={() => toggleCat(c)} className={`rounded-full border-2 border-g px-4 py-1.5 text-sm font-semibold ${f.categories.includes(c) ? "bg-g text-white" : "text-g"}`}>{c}</button>
            ))}
          </div>
          <input
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              const c = newCat.trim();
              if (c && !f.categories.includes(c)) toggleCat(c);
              setNewCat("");
            }}
            placeholder="New category, then press Enter"
            className={`${field} mt-3 max-w-xs`}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Article</p>
            <div className="flex gap-1 text-sm font-semibold">
              <button type="button" onClick={() => setTab("write")} className={`rounded px-3 py-1 ${writing ? "bg-g text-white" : "text-g"}`}>Write</button>
              <button type="button" onClick={() => setTab("preview")} className={`rounded px-3 py-1 ${!writing ? "bg-g text-white" : "text-g"}`}>Preview</button>
            </div>
          </div>
          {writing ? (
            <>
              <div className="mt-2 flex flex-wrap items-center gap-1 rounded-t-md border border-b-0 border-line bg-white px-2 py-1">
                <button type="button" className={tool} onClick={() => block("## ", "Section heading")} aria-label="Section heading"><Heading2 size={18} /></button>
                <button type="button" className={tool} onClick={() => block("### ", "Smaller heading")} aria-label="Smaller heading"><Heading3 size={18} /></button>
                <button type="button" className={tool} onClick={() => wrap("**", "bold text")} aria-label="Bold"><Bold size={18} /></button>
                <button type="button" className={tool} onClick={() => wrap("*", "italic text")} aria-label="Italic"><Italic size={18} /></button>
                <button type="button" className={tool} onClick={() => block("- ", "List item")} aria-label="Bullet list"><List size={18} /></button>
                <button type="button" className={tool} onClick={() => block("> ", "Quote")} aria-label="Quote"><Quote size={18} /></button>
                <button type="button" className={tool} onClick={link} aria-label="Link"><Link2 size={18} /></button>
                <label className={`${tool} cursor-pointer`} aria-label="Insert picture">
                  <ImagePlus size={18} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => { addImage(e.target.files[0]); e.target.value = ""; }} />
                </label>
              </div>
              <textarea ref={ta} rows="18" value={f.body} onChange={(e) => set("body", e.target.value)} className={`${field} rounded-t-none font-mono text-sm`} placeholder="Start writing. Use the buttons above for headings, pictures and links." />
            </>
          ) : (
            <div className="mt-2 min-h-60 rounded-md border border-line bg-white p-6">
              <ReactMarkdown components={md}>{f.body || "Nothing to preview yet."}</ReactMarkdown>
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Publish date<input type="date" value={f.date} onChange={(e) => set("date", e.target.value)} className={field} /></label>
          <label className="block text-sm font-semibold">Link to old site (only if the article has no text above)
            <input type="url" value={f.external_url} onChange={(e) => set("external_url", e.target.value)} className={field} />
          </label>
        </div>

        <label className="flex items-center gap-3 font-semibold text-g">
          <input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} className="h-5 w-5 accent-[#0f3a28]" />
          Published (untick to keep it as a hidden draft)
        </label>

        {msg && <p role="status" className="rounded-md bg-mist p-3 text-sm text-g">{msg}</p>}
        <button disabled={busy} className={btn}>{busy ? "Saving..." : "Save post"}</button>
      </form>
    </Shell>
  );
}