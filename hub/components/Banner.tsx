"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";

const dismissalKey = "bloc-v2-rebuild-banner-dismissed";

export default function Banner() {
  const banner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = banner.current;
    if (!element) return;
    const root = document.documentElement.style;
    const measure = () => root.setProperty("--banner-height", element.offsetHeight + "px");
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => {
      observer.disconnect();
      root.removeProperty("--banner-height");
    };
  }, []);

  return (
    <div ref={banner} data-announcement className="fixed inset-x-0 top-0 z-[100] bg-[#2563eb] px-9 py-[5px] text-center font-mono text-[11px] leading-[15px] text-white">
      <span className="hidden md:inline">We’re rebuilding Bloc from the ground up. </span>
      Bloc v2 is in development.{" "}
      <span className="hidden lg:inline">Looking for the existing CLI? </span>
      <Link className="block min-[420px]:inline-block whitespace-nowrap underline underline-offset-2" prefetch={false} href="/installation">V1 installation guide ↗</Link>
      <button
        aria-label="Close announcement"
        onClick={() => {
          document.documentElement.dataset.bannerClosed = "true";
          try {
            localStorage.setItem(dismissalKey, "true");
          } catch {
            // Dismiss for this session even when storage is unavailable.
          }
        }}
        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 hover:bg-white/15"
      >
        <X size={15} />
      </button>
    </div>
  );
}
