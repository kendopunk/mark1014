import type { Metadata } from "next";
import { PagefindSearch } from "@/components/PagefindSearch";

export const metadata: Metadata = {
  title: "Search",
  // A search box has no content of its own; keep it out of search results.
  robots: { index: false, follow: true },
  alternates: { canonical: "/search/" },
};

export default function SearchPage() {
  return (
    <section>
      <h1 className="font-serif text-4xl font-semibold">Search Sermons</h1>
      <p className="mt-2 mb-8 text-ink-soft">
        Search by title, scripture, theme, or any word in a sermon.
      </p>
      <PagefindSearch />
    </section>
  );
}
