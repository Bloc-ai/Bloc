import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import { source } from "@/lib/source";
import MobileSidebarToggle from "./MobileSidebarToggle";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.pageTree}
      nav={{ enabled: false }}
      searchToggle={{ enabled: false }}
      sidebar={{ collapsible: false }}
      themeSwitch={{ enabled: false }}
    >
      {children}
      <MobileSidebarToggle />
    </DocsLayout>
  );
}
