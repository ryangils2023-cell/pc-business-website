import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-subtle py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-6">
        <p>© {new Date().getFullYear()} Northern Forge PCs. Local support in Calgary, AB.</p>
        <div className="flex gap-4">
          <Link href="/warranty-returns">Warranty & Returns</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
