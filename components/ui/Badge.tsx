export function Badge({ text }: { text: string }) {
  return <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{text}</span>;
}
