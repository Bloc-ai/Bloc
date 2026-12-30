import { absolute, mission } from "./site";
import { source, blogSource } from "./source";

const sections = [
  ["Project", "/project", "Mission, architecture, development plan and proposed tests"],
  ["Blog", "/blog", "Notes on building Bloc"],
  ["Release notes", "/updates", "Published changes"],
  ["V1 installation", "/installation", "Install the existing CLI"],
  ["V1 registry", "/registry", "Community recipes for the existing CLI"],
];

export async function readingGuide(full: boolean) {
  const lines = [
    "# Bloc", "", "> " + mission, "",
    "The available CLI and public recipe registry belong to V1. V2 is a ground-up rebuild.",
    "", "## Start here", "",
    ...sections.map(([name, path, summary]) => `- [${name}](${absolute(path)}): ${summary}`),
    "", "## Bloc v2 plans", "",
    "Runtime will check hardware, launch an existing inference engine and verify a real request. A private recipe will record the working setup without credentials.",
    "",
    "Management will give people and applications individual access, track usage and protect interactive work from large batch jobs.",
    "",
    "Mesh will let an operator approve another machine running a copy of the model. The goal is to balance new requests across healthy machines behind one endpoint. The proposed test measures requests completed within the same latency target. No performance result is claimed.",
  ];
  const groups = [
    { title: "Articles", pages: blogSource.getPages().filter(page => !page.data.draft) },
    { title: "Bloc V1 documentation", pages: source.getPages() },
  ];
  for (const group of groups) {
    lines.push("", "## " + group.title, "");
    for (const page of group.pages) {
      const link = `[${page.data.title}](${absolute(page.url)})`;
      if (full) lines.push("### " + link, "", await page.data.getText("processed"), "");
      else lines.push(`- ${link}: ${page.data.description ?? ""}`);
    }
  }
  if (!full) lines.push("", `[Full text](${absolute("/llms-full.txt")})`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
