import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkHtml from "remark-html";
// Dev only: rewritten by scripts/content-version.mjs whenever content/ changes,
// which makes Next.js refresh open pages. See sermonFiles() below.
import { contentVersion } from "./content-version";

/**
 * Sermons live as Markdown files in /content/sermons.
 * The file name (minus .md) becomes the URL slug: /sermons/<slug>/
 *
 * This module only runs at build time (inside Server Components), so it is
 * safe to read from the filesystem here.
 */

const SERMONS_DIR = path.join(process.cwd(), "content", "sermons");

export type SermonMeta = {
  slug: string;
  title: string;
  /**
   * Scripture references, main passage first, e.g. ["Luke 15:3-7", "John 10:11"].
   * In front matter `scripture` may be a single string or a list.
   */
  scriptures: string[];
  summary: string;
  /** Optional liturgical season, e.g. "Advent", "Lent", "Ordinary Time" */
  season?: string;
  /** Optional object-lesson props to bring */
  materials: string[];
  tags: string[];
  draft: boolean;
  /**
   * Optional position on the homepage. Sermons with an order come first,
   * lowest number first; the rest follow alphabetically by title.
   */
  order?: number;
};

export type Sermon = SermonMeta & {
  /** Rendered HTML of the Markdown body */
  html: string;
};

function toStringList(value: unknown): string[] {
  const list = Array.isArray(value) ? value : value == null ? [] : [value];
  return list.map((v) => String(v).trim()).filter(Boolean);
}

function readSermonFile(fileName: string) {
  const slug = fileName.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(SERMONS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  if (!data.title) throw new Error(`Sermon "${fileName}" is missing a title`);
  if (data.order != null && !Number.isFinite(data.order)) {
    throw new Error(
      `Sermon "${fileName}" has an invalid order: "${data.order}". Use a number.`,
    );
  }

  const meta: SermonMeta = {
    slug,
    title: String(data.title),
    scriptures: toStringList(data.scripture),
    summary: String(data.summary ?? ""),
    season: data.season ? String(data.season) : undefined,
    materials: toStringList(data.materials),
    tags: toStringList(data.tags),
    draft: Boolean(data.draft),
    order: data.order ?? undefined,
  };

  return { meta, content };
}

function sermonFiles(): string[] {
  // Referencing contentVersion keeps the import from being optimized away, so
  // Next.js links this module to the generated file and reloads it on change.
  if (!contentVersion)
    throw new Error("Run `npm install` to generate content-version.ts");
  if (!fs.existsSync(SERMONS_DIR)) return [];
  return fs.readdirSync(SERMONS_DIR).filter((f) => f.endsWith(".md"));
}

function compareSermons(a: SermonMeta, b: SermonMeta): number {
  // Ordered sermons first (ascending), then unordered ones; ties go alphabetical.
  const ao = a.order ?? Infinity;
  const bo = b.order ?? Infinity;
  if (ao !== bo) return ao - bo;
  return a.title.localeCompare(b.title, "en", { sensitivity: "base" });
}

/** All published sermons in homepage order (see compareSermons). */
export function getAllSermons(): SermonMeta[] {
  return sermonFiles()
    .map((f) => readSermonFile(f).meta)
    .filter((s) => !s.draft)
    .sort(compareSermons);
}

type MdNode = {
  type: string;
  value?: string;
  depth?: number;
  children?: MdNode[];
  data?: { hProperties?: Record<string, unknown> };
};

function nodeText(node: MdNode): string {
  return node.value ?? (node.children ?? []).map(nodeText).join("");
}

/**
 * Gives every heading an id ("## Side Effects" -> id="side-effects"), so each
 * section can be linked to, and so Pagefind can show matching sections
 * (sub-results) in search. remark-html prefixes ids with "user-content-".
 */
function remarkHeadingIds() {
  return (tree: MdNode) => {
    const used = new Map<string, number>();
    const walk = (node: MdNode) => {
      if (node.type === "heading") {
        const base =
          nodeText(node)
            .toLowerCase()
            .replace(/[\u2018\u2019']/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "") || "section";
        const n = used.get(base) ?? 0;
        used.set(base, n + 1);
        node.data = {
          ...node.data,
          hProperties: {
            ...node.data?.hProperties,
            id: n ? `${base}-${n}` : base,
          },
        };
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

export async function getSermon(slug: string): Promise<Sermon | null> {
  const fileName = `${slug}.md`;
  if (!sermonFiles().includes(fileName)) return null;

  const { meta, content } = readSermonFile(fileName);
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkHeadingIds)
    .use(remarkHtml)
    .process(content);

  return { ...meta, html: processed.toString() };
}

/** "Luke 15:3-7" or "Luke 15:3-7; John 10:11" */
export function formatScriptures(scriptures: string[]): string {
  return scriptures.join("; ");
}
