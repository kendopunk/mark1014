import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  // TODO: Replace with a one-sentence description of the site's purpose.
  description: "About Mark 10:14, a free collection of children's sermons.",
  alternates: { canonical: "/about/" },
  openGraph: { ...baseOpenGraph, type: "website", url: "/about/" },
};

// TODO: Replace the placeholder text below with your own words.
export default function AboutPage() {
  return (
    <article>
      <h1 className="font-serif text-4xl font-semibold">About</h1>

      <div className="prose prose-lg mt-8 max-w-none prose-stone prose-headings:font-serif prose-headings:text-ink">
        <p className="lead">
          <em>[Placeholder]</em> Describe the purpose of this site here: why you write children&rsquo;s
          sermons, who they&rsquo;re for, and how others are welcome to use them.
        </p>

        <h2>Why &ldquo;Mark 10:14&rdquo;?</h2>
        <p>
          <em>[Placeholder]</em> Share what this verse means to you and to your ministry.
        </p>

        <h2>Using these sermons</h2>
        <p>
          <em>[Placeholder]</em> Let visitors know how they may use and adapt these sermons in their own
          congregations, classrooms, or homes.
        </p>

        <h2>About the author</h2>
        <p>
          <em>[Placeholder]</em> A few words about yourself and your church.
        </p>
      </div>
    </article>
  );
}
