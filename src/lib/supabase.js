import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;

export const imageUrl = (path) => {
  if (!supabase || !path) return "";
  return supabase.storage.from("gallery").getPublicUrl(path).data.publicUrl;
};

export async function saveEnquiry(payload) {
  if (!supabase) return { ok: false, skipped: true };
  try {
    const { error } = await supabase.from("enquiries").insert([payload]);
    return { ok: !error, error };
  } catch (err) {
    return { ok: false, error: err };
  }
}

export async function saveSubscriber(payload) {
  if (!supabase) return { ok: false, skipped: true };
  try {
    const { error } = await supabase.from("subscribers").insert([payload]);
    return { ok: !error, error };
  } catch (err) {
    return { ok: false, error: err };
  }
}

let heroCache;
export function loadHeroes() {
  if (!supabase) return Promise.resolve({});
  heroCache ??= supabase.storage
    .from("heroes")
    .list("", { limit: 100 })
    .then(({ data }) => {
      const map = {};
      (data ?? []).forEach((f) => {
        if (!f.id) return;
        map[f.name.replace(/\.[^.]+$/, "").toLowerCase()] =
          supabase.storage.from("heroes").getPublicUrl(f.name).data.publicUrl;
      });
      return map;
    })
    .catch(() => ({}));
  return heroCache;
}

export const blogImageUrl = (path) =>
  path && supabase ? supabase.storage.from("blog").getPublicUrl(path).data.publicUrl : null;

export const estateImageUrl = (path) =>
  path && supabase ? supabase.storage.from("estates").getPublicUrl(path).data.publicUrl : null;