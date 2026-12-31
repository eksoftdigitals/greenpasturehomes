import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_NAME = "Greenpasture Homes";
const SITE_URL = "https://greenpasturehomes.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-cover.jpg`;
const DEFAULT_DESC =
  "Affordable land, housing estates and property investment in Abuja and Ogun State, with flexible payment plans and verifiable titles.";

export default function SeoHead({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  type = "website",
  keywords,
  jsonLd = null,
}) {
  const { pathname } = useLocation();
  const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | Land and estates in Abuja and Ogun`;
    document.title = fullTitle;

    const setMeta = (attr, key, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", description);
    if (keywords) setMeta("name", "keywords", keywords);

    setMeta("property", "og:type", type);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", image || DEFAULT_IMAGE);

    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image || DEFAULT_IMAGE);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    const existingLd = document.querySelector('script[data-seo-ld="true"]');
    if (jsonLd) {
      const script = existingLd || document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-ld", "true");
      script.textContent = JSON.stringify(jsonLd);
      if (!existingLd) document.head.appendChild(script);
    } else if (existingLd) {
      existingLd.remove();
    }

    return () => {
      const ld = document.querySelector('script[data-seo-ld="true"]');
      if (ld && jsonLd) ld.remove();
    };
  }, [title, description, image, type, keywords, canonicalUrl, jsonLd]);

  return null;
}
