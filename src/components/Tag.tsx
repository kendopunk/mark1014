export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-sage-light px-3 py-0.5 text-xs font-medium text-ink-soft">
      {children}
    </span>
  );
}
