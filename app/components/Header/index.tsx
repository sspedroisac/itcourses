import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import CatalogLink from "./CatalogLink";
import LanguageSwitcher from "../LanguageSwitcher";
import Logo from "../Logo";
import ThemeToggle from "../ThemeToggle";

export default async function Header() {
  const t = await getTranslations("Header");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <div className="mx-auto flex min-h-16 w-full max-w-site-w items-center justify-between gap-2 border-x border-border px-4 sm:gap-6 sm:px-12 lg:px-16">
        <Link href="/" className="shrink-0 rounded-md">
          <Logo
            iconClassName="size-9 rounded-lg border border-border bg-surface-muted p-2"
            titleClassName="whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg"
          />
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <nav aria-label={t("navigation")}>
            <CatalogLink label={t("catalog")} />
          </nav>
          <div className="flex items-center gap-1.5 border-l border-border pl-1.5 sm:gap-2 sm:pl-3">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
