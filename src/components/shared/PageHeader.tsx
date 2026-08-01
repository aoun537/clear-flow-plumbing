import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  /** One or two lines of supporting copy. */
  intro?: string;
  /** Breadcrumb label for the current page (the Home crumb is automatic). */
  crumb: string;
}

/**
 * Standard header band for inner pages. Inner routes have no hero, so this
 * supplies the top padding the fixed navbar needs plus an <h1> for the page.
 *
 * Keep exactly one <h1> per page — this is it, so page bodies should start at
 * <h2>.
 */
export function PageHeader({ title, intro, crumb }: PageHeaderProps) {
  return (
    <header className="relative pt-32 md:pt-40 pb-12 md:pb-16 overflow-hidden isolate">
      {/* Soft brand glow so the band reads as deliberate rather than empty. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_70%_60%_at_50%_-20%,hsl(var(--brand)/0.16),transparent_70%)]"
      />

      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-1.5 text-sm text-fg/50">
            <li>
              <Link href="/" className="hover:text-brand transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-4 h-4" />
            </li>
            <li className="text-fg/80" aria-current="page">
              {crumb}
            </li>
          </ol>
        </nav>

        <h1 className="text-fluid-h2 font-bold text-fg text-balance">{title}</h1>

        {intro && (
          <p className="mt-4 text-lg text-fg/65 max-w-2xl text-balance">
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
