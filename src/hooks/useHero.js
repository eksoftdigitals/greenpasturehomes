import { useEffect, useState } from "react";
import { loadHeroes } from "../lib/supabase.js";

export default function useHero(...keys) {
  const [url, setUrl] = useState(null);
  const k = keys.join("|");
  useEffect(() => {
    let on = true;
    loadHeroes().then((map) => {
      if (on) setUrl(keys.map((x) => map[x]).find(Boolean) || null);
    });
    return () => { on = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);
  return url;
}