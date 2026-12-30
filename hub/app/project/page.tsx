import { pageMetadata, Schema, absolute } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";
import MeshDiagram from "./MeshDiagram";

const title = "The Project | Bloc";
const description = "Inside Bloc v2, a project to run private AI services on hardware your organization controls.";
export const metadata: Metadata = pageMetadata("/project", title, description);

const chapters = [
  ["mission", "Mission"],
  ["architecture", "Architecture"],
  ["recipes", "Private recipes"],
  ["roadmap", "Roadmap"],
  ["proof", "The first test"],
  ["vision", "Long term"],
];

function Chapter({ index, heading, children }: {
  index: number;
  heading: string;
  children: React.ReactNode;
}) {
  const [id, name] = chapters[index];
  return (
    <section id={id} aria-labelledby={id + "-title"}
      className="grid scroll-mt-[calc(5rem+var(--banner-height,0px))] gap-6 border-t border-zinc-300 py-16 md:grid-cols-[1fr_3fr] md:py-28 dark:border-zinc-700">
      <div className="pt-2 font-mono text-xs uppercase tracking-widest text-blue-700 dark:text-blue-400">
        0{index + 1} / {name}
      </div>
      <div className="max-w-3xl">
        <h2 id={id + "-title"} className="mb-8 font-switzer text-3xl font-medium leading-tight tracking-tight text-balance md:text-5xl">{heading}</h2>
        <div className="space-y-6 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 [&_p]:font-switzer [&_h3]:font-switzer [&_h3]:font-medium [&_h3]:text-foreground [&_h3]:text-2xl [&_h3]:mb-2 [&_a]:underline [&_a]:underline-offset-4">
          {children}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["Establish a baseline", "Run one model on one machine. Record how quickly it answers short questions and how it behaves when several long requests arrive together."],
  ["Connect the team", "Put access controls in front of the model. Connect a chat client and an application. Check that a user’s limits apply across both and that revoking one credential leaves the other intact."],
  ["Reproduce the deployment", "Capture the working setup as a private recipe. Restore it on a clean machine and report which settings changed and which tests passed."],
  ["Add a second machine", "Let an administrator approve a new server. Route traffic to it only after validation, then deliberately take it offline to test recovery."],
  ["Explain capacity", "Bring queue times, usage and machine health into a single view. Show administrators when changing a limit might help and when another server could make a difference."],
];

export default function ProjectPage() {
  return (
    <article id="top" className="mx-auto w-full max-w-6xl scroll-mt-32 px-5 pb-12 text-foreground">
      <Schema data={{ "@type": "AboutPage", url: absolute("/project"), name: title, description,
        mainEntity: { "@type": "Project", name: "Bloc v2", description, url: absolute("/project") } }} />
      <header className="grid items-center gap-12 py-16 lg:min-h-[80svh] lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p className="mb-7 font-mono text-xs tracking-widest text-blue-700 uppercase dark:text-blue-400">The Project / Bloc v2 · In development</p>
          <h1 className="font-switzer text-5xl font-medium leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            One private AI service for <span className="box-decoration-clone bg-[#2563eb] px-1 font-switzer text-white">the whole team.</span>
          </h1>
          <p className="mt-8 max-w-xl font-switzer text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            We’re rebuilding Bloc for the people who run AI inside institutions and enterprises.
            We want them to start with one machine, give colleagues access and add capacity
            without asking everyone to reconnect.
          </p>
        </div>
        <MeshDiagram />
      </header>

      <nav aria-label="Project sections" className="grid grid-cols-2 gap-x-3 gap-y-5 border-t border-zinc-300 py-7 font-mono text-sm sm:grid-cols-3 lg:flex lg:justify-between dark:border-zinc-700">
        {chapters.map(([id, name], index) => (
          <a key={id} href={`#${id}`} className="hover:underline underline-offset-4">
            <span className="mr-2 text-blue-700 dark:text-blue-400">0{index + 1}</span>{name}
          </a>
        ))}
      </nav>

      <Chapter index={0} heading="What changes when a model becomes a shared service?">
        <p>Imagine a lab with twenty researchers and one GPU server. In the morning, a researcher asks a question about a paper. By lunch, a colleague has started a job that reads thousands of documents. The next question sits in a queue.</p>
        <p>Both people have legitimate work to do. The person running the server needs to know who is waiting, how much capacity the batch job is using and whether giving chat priority would help. Buying a second machine only makes sense once they understand the delay.</p>
        <p>Some teams already assemble this themselves. A <a href="https://www.reddit.com/r/LocalLLaMA/comments/1sf57nh/serving_1b_tokensday_locally_in_my_research_lab/">hospital research lab</a> described combining vLLM, LiteLLM, PostgreSQL, Prometheus and Grafana. Each handled a different part of serving models, controlling access and measuring demand.</p>
        <p>Bloc’s mission is to make that service practical for a team to operate on its own hardware. The organization chooses the models, controls who can use them and decides when to expand.</p>
      </Chapter>

      <Chapter index={1} heading="Follow a request through Bloc">
        <p>In the proposed design, a researcher signs into a chat app and sends a question. The app uses the same private API address as the lab’s document processing software. Three parts of Bloc work together to answer it.</p>
        <div>
          <h3>Management checks access</h3>
          <p>Who sent the request? Which models can they use? A researcher may use both chat and a coding tool. Each credential should be independently revocable, while requests from both count toward that person’s allowance. A background job can have its own identity and concurrency limit.</p>
        </div>
        <div>
          <h3>Mesh chooses a machine</h3>
          <p>Mesh looks for healthy machines that have the requested model ready. With one server, all work goes there. With two, it can consider the work already running and waiting on each. Sending every other request to the second machine could overwhelm it if it’s slower.</p>
        </div>
        <div>
          <h3>Runtime executes the request</h3>
          <p>Runtime manages the model on each machine. It checks available memory, starts an existing inference engine such as llama.cpp or vLLM and verifies that the engine can answer a real prompt. The engine generates the response, which streams back through the same endpoint.</p>
        </div>
        <p>Afterward, the operator should be able to see how long the request waited, when the first token arrived and whether it completed. Measuring those events does not require storing the text of the conversation. Chat history, document storage and external tools need their own privacy controls.</p>
      </Chapter>

      <Chapter index={2} heading="Keep a record of what worked">
        <p>V1 started with a useful idea. When someone gets a model running well, the next person should be able to repeat that work. V2 brings that idea inside the organization. The first use for a recipe is to restore a service or bring another machine online.</p>
        <p>A recipe should record the model revision, weight format, engine build, memory settings and hardware. Alongside it, we want to save the workload used to test the deployment and the results. Credentials stay separate. Permission to read the configuration doesn’t grant permission to download restricted weights or use the service.</p>
        <p>Why repeat the test? In <a href="https://blog.ayjc.net/posts/replacing-ollama-with-llama-server/">one two-machine deployment</a>, the model loaded successfully and ran out of memory on its first prompt. The operator had to reduce how much input the engine processed at once. That’s why our plan calls for checking the destination machine before sending it team traffic.</p>
      </Chapter>

      <Chapter index={3} heading="Phase 1, in build order">
        <p>These are the milestones we’re working toward. Each step gives us a way to check the next one.</p>
        <ol className="border-b border-zinc-300 dark:border-zinc-700">
          {steps.map(([name, detail], i) => (
            <li key={name} className="grid grid-cols-[2rem_1fr] gap-2 border-t border-zinc-300 py-6 sm:gap-5 dark:border-zinc-700">
              <span className="pt-1 text-sm text-blue-700 dark:text-blue-400">0{i+1}</span>
              <div><h3>{name}</h3><p>{detail}</p></div>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter index={4} heading="Does a second machine actually help?">
        <p>We’ll replay the same mix of short chats and long document jobs on one server, then on two. We’ll keep the model and response-time target fixed. The question is how many requests can finish on time as more people use the service.</p>
        <div className="border-l-2 border-[#2563eb] pl-6">
          <h3>What counts as a pass</h3>
          <p>More requests finish within the target time without a higher failure rate. We’ll also look at the slowest requests so a good average can’t hide long waits. When we disconnect the second server, the first must still accept new requests at the same address.</p>
        </div>
        <p>Each machine runs a copy of the model. That can reduce queueing, but a single answer may take just as long to generate. A request interrupted on a disconnected machine may need a retry. Splitting a model too large for one machine across several servers is a separate problem for later.</p>
      </Chapter>

      <Chapter index={5} heading="Intelligence as an appliance">
        <p>Long term, we want running private AI to feel as ordinary as connecting a router. A home or office could plug in a Bloc Box, open a desktop chat app or connect software through an API. When demand grows, the owner could add another box.</p>
        <p>We’re starting with software for hardware people already own. The first milestone is a team that can keep working while its infrastructure changes underneath it.</p>
      </Chapter>

      <footer className="flex flex-wrap justify-between gap-6 border-t border-zinc-300 pt-8 font-mono text-sm dark:border-zinc-700">
        <Link className="hover:underline" href="/docs">V1 documentation ↗</Link>
        <a className="hover:underline" href="#top">Back to top ↑</a>
      </footer>
    </article>
  );
}
