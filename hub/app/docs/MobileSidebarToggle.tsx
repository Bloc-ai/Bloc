"use client";

import { useDocsLayout } from "fumadocs-ui/layouts/docs";
import { Menu, X } from "lucide-react";

export default function MobileSidebarToggle() {
  const { slots } = useDocsLayout();
  const { open, setOpen } = slots.sidebar.useSidebar();

  return (
    <button
      onClick={() => setOpen(!open)}
      className="md:hidden fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg border border-blue-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
      aria-label="Toggle Documentation Sidebar"
    >
      {open ? (
        <X className="w-5 h-5" />
      ) : (
        <Menu className="w-5 h-5" />
      )}
    </button>
  );
}
