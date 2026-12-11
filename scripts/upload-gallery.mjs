import { createClient } from "@supabase/supabase-js";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const { SUPABASE_URL, SUPABASE_SERVICE_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_KEY first.");
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

const ROOT = "gallery-upload";
const CATEGORY = {
  "access-estate": "Access Estate",
  "green-city-estate": "Green City Estate",
  "estate-overview": "Estate Overview",
  "gateway-estate": "Gateway Estate",
};
const TYPES = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };

const { data: existing } = await supabase.from("gallery_images").select("path");
const have = new Set((existing ?? []).map((r) => r.path));

for (const [folder, category] of Object.entries(CATEGORY)) {
  let files;
  try { files = (await readdir(path.join(ROOT, folder))).sort(); }
  catch { console.log(`skip ${folder} (no folder)`); continue; }
  let n = 0;
  for (const file of files) {
    const type = TYPES[path.extname(file).toLowerCase()];
    if (!type) continue;
    const dest = `${folder}/${file}`;
    const body = await readFile(path.join(ROOT, folder, file));
    const { error: upErr } = await supabase.storage.from("gallery").upload(dest, body, { contentType: type, upsert: true });
    if (upErr) { console.error("upload failed:", dest, upErr.message); continue; }
    if (!have.has(dest)) {
      const title = path.parse(file).name.replace(/[-_]+/g, " ");
      const { error } = await supabase.from("gallery_images").insert({ title, category, path: dest, sort: ++n });
      if (error) { console.error("row failed:", dest, error.message); continue; }
    }
    console.log("ok", dest);
  }
}