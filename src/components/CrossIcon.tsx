/** A simple cross with a soft halo. Inherits color via `currentColor`. */
export function CrossIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <circle cx="16" cy="12" r="10" fill="currentColor" opacity="0.15" />
      <rect x="14" y="3" width="4" height="26" rx="1.5" fill="currentColor" />
      <rect x="7" y="9" width="18" height="4" rx="1.5" fill="currentColor" />
    </svg>
  );
}
