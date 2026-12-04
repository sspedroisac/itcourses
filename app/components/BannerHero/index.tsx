// === Components ===
import Link from "next/link";
import { BookOpen, FileText } from "lucide-react";
import { Link as I18nLink } from "@/i18n/navigation";
import { FaGithub } from "react-icons/fa";

// === Utils ===
import siteConfig from "../../config/site";
import { getTranslations } from "next-intl/server";

const previewLessons = ["scrum", "xp", "testing"] as const;

// === Component ===
export default async function BannerHero({ locale }: { locale: string }) {
  const t = await getTranslations({
    locale,
    namespace: "bannerHero",
  });

  return (
    <section className="border-b border-border bg-background">
      <div className="home-hero-grid mx-auto grid max-w-site-w items-center gap-10 border-x border-border px-6 py-16 sm:px-12 lg:grid-cols-[3fr_2fr] lg:gap-16 lg:px-16 lg:py-24">
        <div className="text-center lg:text-left">
          <h1 className="text-balance text-[clamp(2.5rem,6vw,5rem)] leading-[1.04] font-semibold tracking-[-0.065em]">
            {t("title")}
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <I18nLink
              href="/courses"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-button px-6 text-sm font-semibold text-on-button transition-[background-color,box-shadow,scale] hover:bg-button-hover hover:shadow-md motion-safe:active:scale-[0.98]"
            >
              {t("cta")}
            </I18nLink>
            <Link
              href={siteConfig.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-[background-color,border-color] hover:border-current hover:bg-surface-muted"
            >
              <FaGithub size={18} />
              GitHub
            </Link>
          </div>
        </div>
        <aside
          aria-labelledby="hero-course-preview"
          className="mx-auto w-full max-w-sm rounded-2xl border border-border bg-surface-muted p-3 shadow-sm transition-[box-shadow,border-color] hover:border-muted-foreground/40 hover:shadow-md sm:p-4"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-surface-muted">
                <BookOpen size={18} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{t("preview.label")}</p>
                <h2 id="hero-course-preview" className="font-semibold tracking-tight">
                  {t("preview.title")}
                </h2>
              </div>
            </div>
            <ul className="divide-y divide-border">
              {previewLessons.map((lesson) => (
                <li
                  key={lesson}
                  className={
                    lesson === "scrum"
                      ? "flex items-center gap-3 border-l-2 border-l-primary bg-surface-muted px-4 py-3 text-sm font-semibold sm:px-5"
                      : "flex items-center gap-3 border-l-2 border-l-transparent px-4 py-3 text-sm text-muted-foreground sm:px-5"
                  }
                >
                  <FileText size={16} className="shrink-0" aria-hidden="true" />
                  {t(`preview.${lesson}`)}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
