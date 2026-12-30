import { pageMetadata, Schema, absolute } from "@/lib/site";
import InstallationClient from "./InstallationClient";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata("/installation", "Install the CLI | Bloc V1", "Install and configure the existing Bloc V1 CLI on macOS, Linux or Windows. Bloc v2 is in development.");

export default function InstallationPage() {
  return (
    <>
      <Schema data={{ "@type": "TechArticle", headline: "Install the Bloc V1 CLI",
        url: absolute("/installation"), description: metadata.description }} />
      <InstallationClient />
    </>
  );
}
