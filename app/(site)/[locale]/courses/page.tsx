// === Components ===
import SectionWrapper from "../../../components/SectionWrapper";
import CoursesFilter from "../../../components/CoursesFilter";
import SearchCourses from "../../../components/SearchCourses";

// === Utils ===
import { getCourses } from "../../../lib/courses";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

// === Page ===
export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const courses = await getCourses("", locale);
  const t = await getTranslations({
    locale,
    namespace: "coursesPage",
  });

  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-[76vh]">
          Loading...
        </div>
      }
    >
      <main>
        <SectionWrapper classNameInner="min-h-[76vh]">
          <header className="mb-8 border-b border-border pb-8 sm:mb-10">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {t("description")}
            </p>
          </header>

          <div className="grid items-start gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8">
            <aside>
              <CoursesFilter />
            </aside>
            <SearchCourses courses={courses} />
          </div>
        </SectionWrapper>
      </main>
    </Suspense>
  );
}
