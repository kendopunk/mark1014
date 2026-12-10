import Link from "next/link";
import { formatScriptures, type SermonMeta } from "@/lib/sermons";
import { Tag } from "./Tag";

export function SermonCard({ sermon }: { sermon: SermonMeta }) {
  return (
    <article className="group relative rounded-2xl border border-gold-light/80 bg-white/60 p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-md">
      <p className="text-xs font-semibold tracking-widest text-gold uppercase">{formatScriptures(sermon.scriptures)}</p>
      <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
        <Link href={`/sermons/${sermon.slug}/`} className="after:absolute after:inset-0">
          {sermon.title}
        </Link>
      </h3>
      {sermon.season && <p className="mt-1 text-sm text-ink-soft">{sermon.season}</p>}
      <p className="mt-3 text-ink">{sermon.summary}</p>
      {sermon.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {sermon.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      )}
    </article>
  );
}
