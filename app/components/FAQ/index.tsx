import { getTranslations } from "next-intl/server";
import SectionWrapper from "../SectionWrapper";

const questions = [
  "start",
  "lessonOrder",
  "languages",
  "progress",
  "offline",
  "corrections",
] as const;

export default async function FAQ({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "homeFaq" });

  return (
    <SectionWrapper>
      <section
        aria-labelledby="home-faq-title"
        className="grid gap-6"
      >
        <h2 id="home-faq-title" className="scroll-mt-24 text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h2>
        <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
          {questions.map((item) => (
            <div key={item} className="px-5 py-5 transition-colors hover:bg-surface-muted first:rounded-t-xl last:rounded-b-xl sm:px-6">
              <dt className="font-semibold">{t(`${item}.question`)}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">
                {t(`${item}.answer`)}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </SectionWrapper>
  );
}
