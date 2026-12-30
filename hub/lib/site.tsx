import type { Metadata } from "next";
import { safeJsonLd } from "./safe-json";

export const origin = "https://bloc-theta.vercel.app";
export const absolute = (path: string) => new URL(path, origin).href;
export const mission = "Bloc v2 is in development. We’re building private AI infrastructure so teams can deploy models, manage access and add capacity on hardware they control.";

export function pageMetadata(path: string, title: string, description: string, article = false): Metadata {
  const images = [{ url: "/share", width: 1200, height: 630, alt: "Bloc · Private AI infrastructure for teams" }];
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title, description, siteName: "Bloc", url: path, images,
      type: article ? "article" : "website",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Schema({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: safeJsonLd({ "@context": "https://schema.org", ...data }),
  }} />;
}
