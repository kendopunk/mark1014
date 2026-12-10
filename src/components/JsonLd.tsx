/**
 * Structured data (schema.org JSON-LD) that helps search engines understand a page.
 * Escaping "<" prevents a value from closing the <script> tag early.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
