import type { Metadata } from "next";
import { getAllSermons } from "@/lib/sermons";
import { absoluteUrl, baseOpenGraph, site } from "@/lib/site";
import { SermonCard } from "@/components/SermonCard";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, type: "website", url: "/" },
};

export default function HomePage() {
  const sermons = getAllSermons();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          alternateName: `${site.name} ${site.subtitle}`,
          description: site.description,
          url: absoluteUrl("/"),
          inLanguage: "en",
        }}
      />
      <section className="mb-12 text-center">
        <h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">{site.subtitle}</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">{site.description}</p>
        <figure className="mx-auto mt-8 max-w-lg rounded-2xl border border-gold-light bg-linen/70 px-6 py-5">
          <blockquote className="font-serif text-lg text-ink italic">
            &ldquo;{site.verse.text}&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-xs tracking-widest text-gold uppercase">
            {site.verse.reference}
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="all-sermons">
        <div className="mb-5 flex items-baseline justify-between">
          <h2 id="all-sermons" className="font-serif text-2xl font-semibold">
            All Sermons
          </h2>
          <span className="text-sm text-ink-soft">{sermons.length} total</span>
        </div>

        {sermons.length === 0 ? (
          <p className="text-ink-soft">No sermons yet. Add a Markdown file to content/sermons.</p>
        ) : (
          <ul className="space-y-5">
            {sermons.map((sermon) => (
              <li key={sermon.slug}>
                <SermonCard sermon={sermon} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
