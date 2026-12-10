import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1 className="font-serif text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-ink-soft">
        Like the lost sheep, this page has wandered off. Let&rsquo;s get you back to the flock.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-gold px-5 py-2 font-medium text-white hover:bg-gold/90"
      >
        Browse all sermons
      </Link>
    </section>
  );
}
