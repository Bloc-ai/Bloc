import { pageMetadata, Schema, absolute } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Network, SlidersHorizontal } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import ShortcutButton from "@/components/ShortcutButton";

const title = "Bloc | Private AI infrastructure for teams";
const description = "We’re rebuilding Bloc so institutions and enterprises can run local models, manage access and add capacity on hardware they control.";

export const metadata: Metadata = pageMetadata("/", title, description);

const layers = [
  {
    action: "Deploy",
    name: "Bloc Runtime",
    icon: Cpu,
    copy: "Check the hardware, start a compatible model and test it with a real request. Save the working setup privately so you can reproduce it later.",
  },
  {
    action: "Manage",
    name: "Bloc Management",
    icon: SlidersHorizontal,
    copy: "Give people and applications their own credentials. Set usage limits, see which requests are waiting and keep background jobs from crowding out chat.",
  },
  {
    action: "Scale",
    name: "Bloc Mesh",
    icon: Network,
    copy: "Approve a second machine and test another copy of the model. Spread new requests across healthy servers while everyone keeps using the same address.",
  },
];

const heading = "font-switzer text-3xl md:text-5xl font-medium tracking-tight text-balance";
const body = "font-switzer text-base md:text-lg leading-relaxed text-zinc-700 dark:text-zinc-300";
const label = "font-mono text-xs tracking-widest uppercase text-blue-700 dark:text-blue-400";
const border = "border-zinc-300 dark:border-zinc-700";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className={`relative border ${border} bg-background`}>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-px">
        <span className="absolute top-0 left-0 size-3 border-t border-l border-current" />
        <span className="absolute top-0 right-0 size-3 border-t border-r border-current" />
        <span className="absolute bottom-0 left-0 size-3 border-b border-l border-current" />
        <span className="absolute bottom-0 right-0 size-3 border-b border-r border-current" />
      </div>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 font-switzer [&>section]:grid [&>section]:min-h-[calc(100svh-3rem-var(--banner-height,0px))] [&>section]:content-center [&>section]:py-8">
      <Schema data={{ "@graph": [
        { "@type": "Organization", "@id": absolute("/#organization"), name: "Bloc", url: absolute("/") },
        { "@type": "WebSite", "@id": absolute("/#website"), name: "Bloc", url: absolute("/"), description,
          publisher: { "@id": absolute("/#organization") } },
      ] }} />
      <section className="text-center">
        <Frame>
          <p className={`border-b ${border} px-3 py-4 font-mono text-xs`}>
            <span className="inline-block size-2 bg-[#2563eb] mr-2" />
            Private AI infrastructure for institutions and enterprises
          </p>
          <div className="px-4 py-14 sm:py-20 md:py-24">
            <h1 className="font-switzer text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.2]">
              Private AI for your team,<br />
              <span className="font-switzer box-decoration-clone bg-[#2563eb] px-2 text-white">on hardware you control.</span>
            </h1>
            <p className={`mx-auto mt-8 max-w-2xl text-pretty ${body}`}>
              We’re building Bloc for teams that run AI inside their organization.
              Our goal is to give people and applications one place to use local models,
              let administrators manage access and usage, and add capacity without changing how anyone connects.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ShortcutButton text="Explore the Project" shortcutKey="E" href="/project" variant="black" />
              <ShortcutButton text="V1 Documentation" shortcutKey="D" href="/docs" variant="white" />
            </div>
          </div>
          <div className={`grid grid-cols-3 border-t ${border} font-mono text-xs sm:text-sm`}>
            {layers.map(({ action, icon: Icon }) => (
              <div key={action} className={`flex items-center justify-center gap-2 py-5 border-r last:border-r-0 ${border}`}>
                <Icon size={16} aria-hidden="true" />{action}
              </div>
            ))}
          </div>
        </Frame>
      </section>

      <section className="mx-auto w-full max-w-5xl items-start gap-8 md:grid-cols-2 md:gap-12">
        <h2 className={heading}>What happens when the lab gets busy?</h2>
        <div className={body}>
          <p className="font-switzer">A research group shares one GPU server. Researchers use chat to explore papers while a batch job processes thousands of documents. Suddenly, a question that took seconds takes minutes.</p>
          <p className="font-switzer mt-4">The administrator needs to see what’s waiting, protect time for interactive work and decide whether adding a server would help.</p>
        </div>
      </section>

      <section>
        <h2 className={`${heading} mb-10 text-center md:mb-16`}>What we’re building</h2>
        <Frame>
          <div className="grid md:grid-cols-3">
            {layers.map(({ name, action, copy }, index) => (
              <div key={name} className={`p-7 lg:p-10 border-b md:border-b-0 md:border-r last:border-0 ${border}`}>
                <p className={label}>0{index + 1} / {action}</p>
                <h3 className="font-switzer mt-8 text-2xl font-medium tracking-tight">{name}</h3>
                <p className="font-switzer mt-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">{copy}</p>
              </div>
            ))}
          </div>
        </Frame>
      </section>

      <section className="mx-auto w-full max-w-3xl text-center">
        <p className={label}>Our first test</p>
        <h2 className={`${heading} mt-5`}>How we’ll know it works</h2>
        <p className={`${body} mt-6 text-pretty`}>
          We’ll add a second server while the team is working and measure how many more
          requests finish within the same response time. Then we’ll disconnect it.
          The first server should keep accepting new requests without anyone changing their settings.
        </p>
        <Link href="/project" className="mt-6 justify-self-center underline underline-offset-4">Read the project roadmap →</Link>
      </section>

      <section className="mx-auto w-full max-w-4xl">
        <h2 className={`${heading} mb-10 text-center md:mb-16`}>Frequently asked questions</h2>
        <FaqAccordion />
      </section>

      <footer className={`flex flex-wrap justify-between gap-6 border-t ${border} py-8 font-mono text-sm`}>
        <Link prefetch={false} href="/" className="font-bold">Bloc</Link>
        <div className="flex flex-wrap gap-x-6 gap-y-3 [&_a:hover]:underline">
          <Link prefetch={false} href="/project">The Project</Link>
          <Link prefetch={false} href="/updates">Updates</Link>
          <Link prefetch={false} href="/blog">Blog</Link>
          <Link prefetch={false} href="/registry">V1 Hub</Link>
          <Link prefetch={false} href="/installation">V1 Installation</Link>
          <Link prefetch={false} href="/docs">V1 Docs</Link>
          <a href="https://github.com/Bloc-ai/Bloc">GitHub ↗</a>
        </div>
      </footer>
    </div>
  );
}
