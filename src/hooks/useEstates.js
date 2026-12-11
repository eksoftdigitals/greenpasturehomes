import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { ESTATES as FALLBACK } from "../data/estates.js";

let cache = null;
let inflight = null;

function load() {
  if (!supabase) return Promise.resolve(null);
  inflight ??= supabase
    .from("estates")
    .select("*")
    .eq("published", true)
    .order("sort", { ascending: true })
    .order("name", { ascending: true })
    .then(({ data, error }) => {
    if (!error) cache = data.map((r) => ({ ...r, mapQuery: r.map_query }));
    return cache;
    })
    .catch(() => null);
  return inflight;
}

export const clearEstatesCache = () => { cache = null; inflight = null; };

export default function useEstates() {
  const [estates, setEstates] = useState(cache ?? FALLBACK);
  useEffect(() => {
    let on = true;
    load().then((d) => { if (on && d) setEstates(d); });
    return () => { on = false; };
  }, []);
  return estates;
}

export function useEstatesLoading() {
  const [loading, setLoading] = useState(!cache);
  useEffect(() => {
    let on = true;
    load().then(() => { if (on) setLoading(false); });
    return () => { on = false; };
  }, []);
  return loading;
}