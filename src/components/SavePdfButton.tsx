"use client";

/**
 * Opens the browser's print dialog, where "Save as PDF" is available as a
 * destination in every modern browser. Print styles in globals.css strip the
 * page down to just the sermon.
 *
 * The document title is swapped to the sermon title while printing, because
 * browsers use it as the suggested PDF file name.
 */
export function SavePdfButton({ title }: { title: string }) {
  function handleClick() {
    const originalTitle = document.title;
    document.title = title;
    window.addEventListener("afterprint", () => (document.title = originalTitle), { once: true });
    window.print();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title="Save this sermon as a PDF or print it"
      className="inline-flex items-center gap-2 rounded-full border border-gold-light bg-white/70 px-3 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:border-gold/60 hover:text-ink print:hidden"
    >
      <PdfIcon className="h-6 w-6 text-rose-deep" />
      Save as PDF
    </button>
  );
}

function PdfIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {/* Page with a folded corner */}
      <path
        d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 2v5h5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      {/* "PDF" label */}
      <rect x="1" y="11" width="17" height="8.5" rx="1.5" fill="currentColor" />
      <text
        x="9.5"
        y="17.6"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
        fill="white"
      >
        PDF
      </text>
    </svg>
  );
}
