import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold-light/70 bg-linen/60 print:hidden">
      <div className="mx-auto max-w-3xl px-5 py-8 text-center text-sm text-ink-soft">
        <p className="font-serif italic">&ldquo;{site.verse.text}&rdquo;</p>
        <p className="mt-1 text-xs tracking-wide uppercase">{site.verse.reference}</p>
        <p className="mt-6 text-xs">
          © {new Date().getFullYear()} {site.name}. Shared freely — please use these in your
          congregation.
        </p>
      </div>
    </footer>
  );
}
