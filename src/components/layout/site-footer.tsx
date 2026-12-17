import Link from "next/link";

import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          {siteConfig.name} — Next.js 16 · Tailwind v4 · shadcn/ui
        </p>
        <nav className="flex items-center gap-4">
          <Link
            href={siteConfig.links.contact}
            className="transition-colors hover:text-foreground"
          >
            문의
          </Link>
        </nav>
      </div>
    </footer>
  );
}
