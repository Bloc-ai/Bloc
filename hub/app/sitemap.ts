import type { MetadataRoute } from "next";
import { absolute } from "@/lib/site";
import { source, blogSource } from "@/lib/source";
import { getSupabaseAnon } from "@/lib/supabase-server";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    ...["/", "/project", "/blog", "/updates", "/installation", "/registry"].map(path => ({ url: absolute(path) })),
    ...source.getPages().map(page => ({ url: absolute(page.url) })),
    ...blogSource.getPages().filter(page => !page.data.draft).map(page => ({
      url: absolute(page.url), lastModified: page.data.date,
    })),
  ];

  // Only include rows visible through the public client. Do not guess modification dates.
  const db = getSupabaseAnon();
  if (!db) return entries;
  const size = 500;
  for (const table of ["recipes", "profiles"] as const) {
    for (let start = 0; ; start += size) {
      const query = table === "recipes"
        ? db.from("recipes").select("creator,name").order("creator").order("name")
        : db.from("profiles").select("username").order("username");
      const { data, error } = await query.range(start, start + size - 1);
      if (error) {
        console.warn("Could not list sitemap entries", table, error.code);
        break;
      }
      for (const row of data) {
        const parts = "creator" in row ? [row.creator, row.name] : [row.username];
        if (parts.some(part => !part || /[/\\]/.test(part) || /^\.{1,2}$/.test(part))) continue;
        const prefix = table === "recipes" ? "/recipes/" : "/users/";
        entries.push({ url: absolute(prefix + parts.map(encodeURIComponent).join("/")) });
      }
      if (data.length < size) break;
    }
  }
  return [...new Map(entries.map(entry => [entry.url, entry])).values()];
}
