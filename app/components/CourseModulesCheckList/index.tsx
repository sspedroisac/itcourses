"use client";

// === Components ===
import CheckBox from "../CheckBox";
import CourseCard from "../CourseCard";
import { Link } from "@/i18n/navigation";
import Collapse from "../Collapse";

// === Utils ===
import { useState, useEffect } from "react";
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
  const t = useTranslations("dictionary");
  const { class: slugClass } = useParams<{ class?: string }>();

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
        className="ml-4 mr-4 mb-4"
        triggerClassName="text-olive-900"
        defaultOpen={true}
      >
        <div className="flex flex-col gap-4">
          {module.classes.map((classItem) => (
            <div key={classItem.slug} className="flex">
              <CheckBox
                checked={progress.includes(classItem.slug)}
                onChange={() => handleCheckBoxChange(classItem.slug)}
              />
              <Link
                className={
                  slugClass === classItem.slug
                    ? "text-primary font-semibold"
                    : ""
                }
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
      <div>
        {showCourseCard && (
          <CourseCard
            title={title}
            totalClassesCount={totalClassesCount}
            slug={slug}
            progress={(progress.length / totalClassesCount) * 100}
          />
        )}
      </div>
      <Collapse
        title={t("modules")}
        className="mt-6 p-0"
        defaultOpen={true}
        triggerClassName="border-b border-border p-4 h-auto"
      >
        {renderFilterSections()}
      </Collapse>
    </div>
  );
}
