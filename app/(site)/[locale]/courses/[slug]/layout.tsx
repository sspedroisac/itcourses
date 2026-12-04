// === Components ===
import SectionWrapper from "../../../../components/SectionWrapper";
import CourseModulesCheckList from "../../../../components/CourseModulesCheckList";

// === Utils ===
import { getCourse } from "../../../../lib/courses";

// === Layout ===
export default async function CourseLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}) {
  const { locale, slug } = await params;

  const course = await getCourse(slug, locale);

  return (
    <SectionWrapper classNameInner="min-h-[75vh]">
      <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8">
        <aside className="min-w-0">
          <CourseModulesCheckList
            modules={course.modules}
            slug={slug}
            totalClassesCount={course.totalClassesCount}
            title={course.title}
          />
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </SectionWrapper>
  );
}
