"use client";

// === Components ===
import CheckBox from "../CheckBox";
import CourseCard from "../CourseCard";
import { Link } from "@/i18n/navigation";
import { ChevronDown } from "lucide-react";
import Collapse from "../Collapse";

// === Utils ===
import { useId, useState, useEffect } from "react";
import { CourseModulesCheckListProps } from "./types";
import { toogleProgress, getProgress } from "../../lib/progress";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";

// === Component ===
export default function CourseModulesCheckList({
  slug,
  modules,
  title,
  totalClassesCount,
  showCourseCard = true,
}: CourseModulesCheckListProps) {
  const [progress, setProgress] = useState<string[]>([]);
  const [expandedForLesson, setExpandedForLesson] = useState<string | null>(null);
  const indexId = useId();
  const t = useTranslations("dictionary");
  const { class: slugClass } = useParams<{ class?: string }>();
  const lessonKey = slugClass ?? "index";
  const isIndexOpen = expandedForLesson === lessonKey;
  const currentLessonTitle =
    modules.flatMap((module) => module.classes).find((lesson) => lesson.slug === slugClass)?.title ?? title;

  const handleCheckBoxChange = (classSlug: string) => {
    toogleProgress(slug, classSlug);
    setProgress(getProgress(slug));
    window.dispatchEvent(new Event("progress-updated"));
  };

  const renderFilterSections = () => {
    return modules.map((module) => (
      <Collapse
        key={module.title}
        title={module.title}
        className="mx-3 mb-3 rounded-lg bg-surface-muted"
        triggerClassName="text-olive-900"
        defaultOpen={true}
      >
        <div className="flex flex-col gap-4">
          {module.classes.map((classItem) => (
            <div key={classItem.slug} className="flex items-start gap-2 text-sm">
              <CheckBox
                checked={progress.includes(classItem.slug)}
                onChange={() => handleCheckBoxChange(classItem.slug)}
              />
              <Link
                aria-current={slugClass === classItem.slug ? "page" : undefined}
                onClick={() => setExpandedForLesson(null)}
                className="min-w-0 rounded-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-foreground"
                href={{
                  pathname: "/courses/[slug]/[class]",
                  params: { slug, class: classItem.slug },
                }}
              >
                <span>{classItem.title}</span>
              </Link>
            </div>
          ))}
        </div>
      </Collapse>
    ));
  };

  useEffect(() => {
    const sync = () => setProgress(getProgress(slug));

    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("progress-updated", sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("progress-updated", sync);
    };
  }, [slug]);

  return (
    <div>
      <button
        type="button"
        aria-expanded={isIndexOpen}
        aria-controls={indexId}
        onClick={() => setExpandedForLesson(isIndexOpen ? null : lessonKey)}
        className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3 text-left transition-colors hover:bg-surface-muted lg:hidden"
      >
        <span className="min-w-0 break-words text-sm font-semibold">
          {currentLessonTitle}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground">
          {isIndexOpen ? t("hideLessonIndex") : t("showLessonIndex")}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={isIndexOpen ? "rotate-180" : undefined}
          />
        </span>
      </button>
      <div id={indexId} className={isIndexOpen ? "mt-3 lg:mt-0" : "hidden lg:block"}>
        {showCourseCard && (
          <CourseCard
            title={title}
            totalClassesCount={totalClassesCount}
            slug={slug}
            progress={(progress.length / totalClassesCount) * 100}
          />
        )}
        <Collapse
          title={t("modules")}
          className={showCourseCard ? "mt-4 p-0 lg:mt-6" : "p-0"}
          defaultOpen={true}
          triggerClassName="border-b border-border p-4 h-auto"
        >
          {renderFilterSections()}
        </Collapse>
      </div>
    </div>
  );
}
