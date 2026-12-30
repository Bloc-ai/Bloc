"use client";

import { useEffect, useRef, useState } from "react";

const stages = ["One server", "Increase load", "Add server B"];
const captions = [
  "Server A runs one copy of the model. It’s processing two requests and has room for two more.",
  "Demand rises to eight requests. A is processing four at once, so four wait in the queue.",
  "B joins with a second copy of the model. Mesh sends the four waiting requests to B while A finishes its own four.",
  "All eight requests finished. Each model copy handled four, and the team used the same endpoint throughout.",
];

export default function MeshDiagram() {
  const diagram = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = diagram.current;
    if (!svg) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (!visible || reduced.matches || document.hidden) svg.pauseAnimations();
      else svg.unpauseAnimations();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [finished, setFinished] = useState(false);
  const paired = step === 2;
  const accent = "#2563eb";
  const processing = step === 0 ? 2 : 4;

  useEffect(() => {
    if (!paired) return;
    const timer = window.setTimeout(() => setFinished(true), 4000);
    return () => window.clearTimeout(timer);
  }, [paired, run]);

  return (
    <figure className="w-4/5 justify-self-center [zoom:0.8] min-w-0 border border-zinc-300 bg-background dark:border-zinc-700">
      <svg ref={diagram} viewBox="0 0 440 292" aria-hidden="true" className="mx-auto block w-full max-w-lg font-mono text-[13px]" textAnchor="middle">
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="0.9" fill="currentColor" opacity=".15" />
          </pattern>
        </defs>
        <rect width="440" height="292" fill="url(#dots)" />
        <path d="M110 56V76H330V56 M220 76V96" fill="none" stroke={accent} strokeWidth="1.6" />
        <circle cx="220" cy="76" r="4" fill={accent} />
        {["Team chat", "Batch job"].map((name, i) => (
          <g key={name} transform={`translate(${i ? 330 : 110} 0)`}>
            <rect x="-80" y="16" width="160" height="40" fill="var(--background)" stroke="currentColor" strokeOpacity=".4" />
            <text y="41" fill="currentColor">{name} · {step === 0 ? 1 : 4}</text>
          </g>
        ))}
        <rect x="112" y="96" width="216" height="56" fill={accent} />
        <text x="220" y="118" fill="white">One private endpoint</text>
        <text x="220" y="138" fill="white" fontSize="12">
          {finished ? "8 complete · 0 queued" : step === 1 ? "4 running · 4 queued" : `${paired ? 8 : 2} running · 0 queued`}
        </text>
        {paired && <circle cx="220" cy="176" r="4" fill={accent} />}
        {(paired ? [110, 330] : [220]).map((x, i) => {
          const path = `M220 152V176H${x}V200`;
          return (
            <g key={x}>
              <path d={path} fill="none" stroke={accent} strokeWidth="1.6" />
              {!finished && (
                <circle key={run} r="4" fill={accent} className="motion-reduce:hidden">
                  <animateMotion path={path} dur={paired ? "1s" : "1.5s"} repeatCount="indefinite" />
                </circle>
              )}
              <g transform={`translate(${x} 200)`}>
                <rect x="-92" width="184" height="74" stroke={step === 1 ? "#d97706" : accent} fill="var(--background)" />
                <text y="21" fill="currentColor">Server {i ? "B" : "A"}</text>
                <text y="42" fontSize="12" fill="currentColor">
                  {finished ? "4 completed" : `Model processing ${processing}`}
                </text>
                {[0, 1, 2, 3].map(slot => (
                  <rect key={slot} x={-70 + slot * 36} y="54" width="32" height="6"
                    fill={finished ? "#16a34a" : step === 1 ? "#d97706" : accent}
                    opacity={slot < processing ? 1 : .15} />
                ))}
              </g>
            </g>
          );
        })}
      </svg>
      <div className="grid grid-cols-3 border-y border-zinc-300 dark:border-zinc-700" role="group" aria-label="Explore how Bloc balances requests">
        {stages.map((name, i) => (
          <button key={name} type="button" aria-pressed={step === i}
            onClick={() => {
              setStep(i);
              setFinished(false);
              setRun(previous => previous + 1);
            }}
            className="min-h-12 cursor-pointer border-r border-zinc-300 px-1 py-2 font-mono text-[11px] last:border-0 hover:bg-blue-500/10 aria-pressed:bg-[#2563eb] aria-pressed:text-white dark:border-zinc-700">
            {name}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" className="min-h-32 px-5 py-4 font-switzer text-base leading-relaxed">
        {captions[finished ? 3 : step]}
      </figcaption>
    </figure>
  );
}
