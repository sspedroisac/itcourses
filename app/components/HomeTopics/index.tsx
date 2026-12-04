import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import SectionWrapper from "../SectionWrapper";

const topics = ["databases", "softwareEngineering", "informationSecurity"] as const;

export default async function HomeTopics({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "homeTopics" });

  return (
    <SectionWrapper className="border-y border-border bg-surface-muted">
      <section aria-labelledby="home-topics-title">
        <h2 id="home-topics-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {topics.map((topic) => (
            <li key={topic} className="bg-surface p-5 transition-colors hover:bg-surface-muted sm:p-6">
              <h3 className="text-lg font-semibold">{t(`${topic}.title`)}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {t(`${topic}.description`)}
              </p>
            </li>
          ))}
        </ul>
        <Link
          href="/courses"
          className="mt-6 inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-sm font-semibold transition-[background-color,border-color] hover:border-muted-foreground/60 hover:bg-background"
        >
          {t("cta")}
        </Link>
      </section>
    </SectionWrapper>
  );
}
