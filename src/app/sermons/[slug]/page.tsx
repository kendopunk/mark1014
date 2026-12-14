import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSermons, getSermon } from "@/lib/sermons";
import { Tag } from "@/components/Tag";
import { JsonLd } from "@/components/JsonLd";
import { SavePdfButton } from "@/components/SavePdfButton";
import { absoluteUrl, baseOpenGraph, site } from "@/lib/site";

// Static export: every sermon page is generated at build time, and any slug
// not returned by generateStaticParams is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSermons().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/sermons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sermon = await getSermon(slug);
  if (!sermon) return {};

  const path = `/sermons/${sermon.slug}/`;
  return {
    title: sermon.title,
    description: sermon.scriptures.length
      ? `${sermon.summary} A children's sermon on ${sermon.scriptures.join(" and ")}.`
      : sermon.summary,
    keywords: [...sermon.scriptures, ...sermon.tags, "children's sermon", "object lesson"],
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      url: path,
      title: sermon.title,
      description: sermon.summary,
      authors: [site.author],
      tags: sermon.tags,
    },
  };
}

export default async function SermonPage({ params }: PageProps<"/sermons/[slug]">) {
  const { slug } = await params;
  const sermon = await getSermon(slug);
  if (!sermon) notFound();

  return (
    // data-pagefind-body tells Pagefind to index ONLY this element (and only
    // pages that have it), so search results are limited to sermons.
    <article data-pagefind-body>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: sermon.title,
          description: sermon.summary,
          author: { "@type": "Person", name: site.author },
          publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
          mainEntityOfPage: absoluteUrl(`/sermons/${sermon.slug}/`),
          image: absoluteUrl("/og-image.png"),
          keywords: sermon.tags.join(", "),
          about: sermon.scriptures.map((name) => ({ "@type": "Thing", name })),
          audience: { "@type": "PeopleAudience", audienceType: "Children" },
          inLanguage: "en",
        }}
      />
      <div className="flex items-center justify-between gap-4 print:hidden" data-pagefind-ignore>
        <Link href="/" className="text-sm text-ink-soft hover:text-gold">
          ← All sermons
        </Link>
        <SavePdfButton title={sermon.title} />
      </div>

      {/* Not shown on the page: gives search results a clean blurb (meta.summary).
          data-pagefind-ignore keeps it out of the word index; meta is still captured. */}
      <p className="hidden" data-pagefind-ignore data-pagefind-meta="summary">
        {sermon.summary}
      </p>

      <header className="mt-6 mb-8 border-b border-gold-light pb-6 print:mt-0">
        {sermon.scriptures.length > 0 && (
          // One element per passage so each becomes its own Pagefind filter value.
          <p className="text-xs font-semibold tracking-widest text-gold uppercase">
            {sermon.scriptures.map((ref, i) => (
              <span key={ref}>
                {i > 0 && "; "}
                <span data-pagefind-filter="scripture">{ref}</span>
              </span>
            ))}
          </p>
        )}
        <h1 className="mt-2 font-serif text-4xl font-semibold text-ink" data-pagefind-meta="title">
          {sermon.title}
        </h1>
        {sermon.season && (
          // Indexed (and weighted above body text) so searching "Advent" or "Lent"
          // finds sermons for that season; the base season is also a "season" filter.
          <p
            className="mt-2 text-ink-soft"
            // Filter on the base season, so "Easter (Mother's Day)" is listed under "Easter".
            data-pagefind-filter={`season:${sermon.season.replace(/\s*\(.*\)$/, "")}`}
            data-pagefind-weight="5"
          >
            {sermon.season}
          </p>
        )}
        {sermon.tags.length > 0 && (
          // Indexed (weighted above body text) so searching "object lesson" finds
          // sermons tagged with it; each tag is also exposed as a "tag" filter.
          <div className="mt-4 flex flex-wrap gap-2 print:hidden" data-pagefind-weight="3">
            {sermon.tags.map((tag) => (
              <span key={tag} data-pagefind-filter="tag">
                <Tag>{tag}</Tag>
              </span>
            ))}
          </div>
        )}
      </header>

      {sermon.materials.length > 0 && (
        <aside className="mb-8 rounded-2xl border border-sky/40 bg-sky-light/60 p-5 print:break-inside-avoid">
          <h2 className="font-serif text-lg font-semibold">What you&rsquo;ll need</h2>
          <ul className="mt-2 list-disc pl-5 text-ink">
            {sermon.materials.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </aside>
      )}

      <div
        className="prose prose-lg max-w-none prose-stone prose-headings:font-serif prose-headings:text-ink prose-a:text-gold prose-blockquote:border-gold-light prose-blockquote:font-serif prose-strong:text-ink"
        dangerouslySetInnerHTML={{ __html: sermon.html }}
      />
    </article>
  );
}
