import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import PageHead from "../components/PageHead.jsx";
import SeoHead from "../components/SeoHead.jsx";
import { supabase, blogImageUrl } from "../lib/supabase.js";

export const md = {
  h2: ({ node, ...p }) => <h2 className="mt-12 text-2xl text-g md:text-3xl" {...p} />,
  h3: ({ node, ...p }) => <h3 className="mt-8 text-xl text-g md:text-2xl" {...p} />,
  p: ({ node, ...p }) => <p className="mt-4 leading-relaxed text-mut" {...p} />,
  ul: ({ node, ...p }) => <ul className="mt-4 list-disc space-y-2 pl-6 text-mut" {...p} />,
  ol: ({ node, ...p }) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-mut" {...p} />,
  a: ({ node, ...p }) => <a className="font-semibold text-o2 hover:underline" target="_blank" rel="noreferrer" {...p} />,
  blockquote: ({ node, ...p }) => <blockquote className="mt-6 border-l-4 border-o pl-5 italic text-g" {...p} />,
  img: ({ node, ...p }) => <img loading="lazy" className="my-8 w-full rounded-lg" {...p} />,
};

export default function NewsPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!supabase) { setStatus("error"); return; }
    setStatus("loading");
    supabase.from("posts").select("*").eq("slug", slug).maybeSingle()
      .then(({ data, error }) => {
        if (error) { setStatus("error"); return; }
        setPost(data);
        setStatus(data ? "ready" : "missing");
      });
  }, [slug]);

  if (status === "loading") return <p className="px-5 py-32 text-center text-mut">Loading...</p>;
  if (status !== "ready")
    return (
      <div className="px-5 py-32 text-center">
        <h1 className="text-3xl text-g">{status === "missing" ? "Post not found" : "Post could not be loaded"}</h1>
        <Link to="/news" className="mt-4 inline-block font-semibold text-o2">Back to news</Link>
      </div>
    );

  const cover = blogImageUrl(post.cover_path);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || post.title,
    datePublished: post.published_at,
    ...(cover ? { image: cover } : {}),
    publisher: {
      "@type": "Organization",
      name: "Greenpasture Homes",
      logo: { "@type": "ImageObject", url: "https://greenpasturehomes.com/logo.png" },
    },
  };

  return (
    <>
      <SeoHead
        title={post.title}
        description={post.excerpt || post.title}
        type="article"
        image={cover || undefined}
        jsonLd={articleLd}
      />
      <PageHead title={post.title} hero="news">
        {new Date(post.published_at).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })}
      </PageHead>
      <article className="mx-auto max-w-3xl px-5 py-14">
        {cover && <img src={cover} alt="" className="mb-8 w-full rounded-lg" />}
        <ReactMarkdown components={md}>{post.body ?? post.excerpt}</ReactMarkdown>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <Link to="/news" className="font-semibold text-g hover:text-o2">Back to all news</Link>
          <Link to="/book" className="rounded-md bg-o px-6 py-3 font-bold text-white transition hover:bg-o2">Book an inspection</Link>
        </div>
      </article>
    </>
  );
}