import Link from "next/link";
import { site } from "@/lib/site";
import { CrossIcon } from "./CrossIcon";

const nav = [
  { href: "/", label: "Sermons" },
  { href: "/search/", label: "Search" },
  { href: "/about/", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-gold-light/70 bg-parchment/70 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <CrossIcon className="h-8 w-8 text-gold transition-transform group-hover:-translate-y-0.5" />
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold text-ink">{site.name}</span>
            <span className="block text-sm tracking-wide text-ink-soft">{site.subtitle}</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-ink-soft transition-colors hover:bg-linen hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
