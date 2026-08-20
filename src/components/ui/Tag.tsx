export function Tag({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-off-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-wood-dark ${className}`}
    >
      {children}
    </span>
  );
}
