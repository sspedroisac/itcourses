import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { FaGithub } from "react-icons/fa";
import siteConfig from "../../config/site";
import Logo from "../Logo";

const footerLinkClass =
  "inline-flex w-fit items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export default async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto max-w-site-w border-x border-border">
        <div className="grid gap-x-8 gap-y-8 px-6 py-10 sm:px-12 md:grid-cols-[2fr_1fr_1fr] lg:px-16 lg:py-12">
          <div className="max-w-xs">
            <Link href="/" className="inline-flex rounded-md">
              <Logo />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </div>

          <nav className="grid content-start gap-3" aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title" className="text-sm font-semibold">
              {t("navigation")}
            </h2>
            <Link href="/courses" className={footerLinkClass}>
              {t("courses")}
            </Link>
            <Link href={{ pathname: "/", hash: "#home-faq-title" }} className={footerLinkClass}>
              {t("faq")}
            </Link>
          </nav>

          <nav className="grid content-start gap-3" aria-labelledby="footer-project-title">
            <h2 id="footer-project-title" className="text-sm font-semibold">
              {t("project")}
            </h2>
            <a href={siteConfig.github.url} className={footerLinkClass}>
              <FaGithub size={16} aria-hidden="true" />
              GitHub
            </a>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-6 py-4 text-sm text-muted-foreground sm:px-12 lg:px-16">
          <p>&copy; {new Date().getFullYear()} Pedro Isac</p>
          <p>{t("license")}</p>
        </div>
      </div>
    </footer>
  );
}
