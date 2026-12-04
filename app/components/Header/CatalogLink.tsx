"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { BookOpen } from "lucide-react";

export default function CatalogLink({ label }: { label: string }) {
  const pathname = usePathname();
  const isCatalog = pathname === "/courses";
  const isCourse = pathname.startsWith("/courses/");

  return (
    <Link
      href="/courses"
      aria-current={isCatalog ? "page" : isCourse ? "location" : undefined}
      title={label}
      className="inline-flex min-h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-transparent px-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground aria-[current]:border-border aria-[current]:bg-surface-muted aria-[current]:text-foreground sm:px-3"
    >
      <BookOpen size={16} aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">{label}</span>
    </Link>
  );
}
