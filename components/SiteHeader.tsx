import Link from "next/link";

const links = [
  ["Prebuilts", "/builds"],
  ["Custom", "/custom"],
  ["Services", "/services"],
  ["About", "/about"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-subtle bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="text-sm font-bold uppercase tracking-[0.16em] text-accent">
          Northern Forge PCs
        </Link>
        <nav aria-label="Primary" className="hidden gap-4 text-sm text-muted md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-foreground focus-visible:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
