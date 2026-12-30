/**
 * Serialize data for embedding inside <script type="application/ld+json">.
 * JSON.stringify alone does NOT escape "</script>", so user-controlled strings
 * (recipe descriptions, bios, ...) could break out of the tag and inject HTML/JS.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Only allow same-origin relative paths for post-login redirects.
 * Rejects absolute URLs, protocol-relative ("//evil.com") and backslash tricks.
 */
export function safeNextPath(next: string | null | undefined, fallback = "/registry"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return fallback;
  }
  return next;
}
