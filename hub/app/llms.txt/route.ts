import { readingGuide } from "@/lib/reading";

export const dynamic = "force-static";

export function GET() {
  return readingGuide(false);
}
