import { pageMetadata, Schema, absolute } from "@/lib/site";
import Link from "next/link";
import { blogSource } from "@/lib/source";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const page = blogSource.getPage([params.slug]);
  if (!page || page.data.draft) notFound();

  const MDX = page.data.body;
  const formattedDate = new Date(page.data.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
    day: "numeric",
  });

  return (
    <article className="max-w-3xl w-full mx-auto px-6 py-16">
      <Schema data={{ "@type": "BlogPosting", headline: page.data.title, description: page.data.description,
        mainEntityOfPage: absolute(page.url), image: absolute("/share"),
        dateModified: page.data.date.toISOString(),
        datePublished: (page.data.published ?? page.data.date).toISOString(),
        author: page.data.authors.map(name => ({ "@type": "Person", name })),
        publisher: { "@type": "Organization", name: "Bloc", url: absolute("/") } }} />
      <Link href="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors mb-12 select-none">
        <svg width="8" height="8" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
          <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Back to blog
      </Link>

      {/* Post Header */}
      <header className="mb-12 border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {formattedDate}
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight font-switzer text-black dark:text-white mb-6 leading-tight">
          {page.data.title}
        </h1>
        
        <p className="font-mono text-sm text-zinc-700 dark:text-zinc-300">
          By {page.data.authors.join(", ")}
        </p>
      </header>

      {/* Post Body (MDX Content) */}
      <div className="text-base md:text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 [&_p]:my-5 [&_p]:font-switzer [&_h2]:font-switzer [&_h2]:mt-12 [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_a]:font-switzer [&_a]:text-blue-700 dark:[&_a]:text-blue-400 [&_a]:underline [&_a]:underline-offset-4 [&_hr]:mt-12 [&_em]:text-sm">
        <MDX />
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  return blogSource.getPages().filter(p => !p.data.draft).map(p => ({ slug: p.slugs[0] }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = blogSource.getPage([params.slug]);
  if (!page || page.data.draft) notFound();

  const title = `${page.data.title} | Bloc Blog`;
  const description = page.data.description;
  return pageMetadata(page.url, title, description ?? page.data.title, true);
}
