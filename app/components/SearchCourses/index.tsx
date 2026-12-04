/* eslint-disable react-hooks/set-state-in-effect */

"use client";

// === Components ===
import CourseCard from "../CourseCard";
import Button from "../Button";
import { Search } from "lucide-react";

// === Utils ===
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "@/i18n/navigation";
import { SearchCoursesProps } from "./type";
import { isCourseFavorite } from "../../lib/favorites";
import { getProgressPercentage } from "../../lib/progress";
import { useTranslations } from "next-intl";

// === Component ===
export default function SearchCourses({ courses }: SearchCoursesProps) {
  const [filteredCourses, setFilteredCourses] = useState(courses);
  const [searchQuery, setSearchQuery] = useState("");
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const t = useTranslations("searchCourses");
  const searchParams = useSearchParams();
  const router = useRouter();

  const renderCourses = () => {
    return filteredCourses.map((course) => (
      <CourseCard
        key={course.slug}
        title={course.title}
        totalClassesCount={course.totalClassesCount}
        slug={course.slug}
        progress={progressMap[course.slug] ?? 0}
      />
    ));
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams);
    params.set("query", searchQuery);
    router.replace({
      pathname: "/courses",
      query: Object.fromEntries(params.entries()),
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const query = params.get("query") || "";
    const favorite = params.get("favorite");
    let filtered = courses;

    if (favorite === "1") {
      filtered = filtered.filter((course) => isCourseFavorite(course.slug));
    } else if (favorite === "0") {
      filtered = filtered.filter((course) => !isCourseFavorite(course.slug));
    } else {
      filtered = courses;
    }

    filtered = filtered.filter((course) =>
      course.title.toLowerCase().includes(query.toLowerCase()),
    );

    setFilteredCourses(filtered);

    const progress: Record<string, number> = {};

    filtered.forEach((course) => {
      progress[course.slug] = getProgressPercentage(
        course.slug,
        course.totalClassesCount,
      );
    });

    setProgressMap(progress);
  }, [searchParams, courses]);

  return (
    <div>
      <form
        onSubmit={handleSearchSubmit}
        role="search"
        className="relative flex flex-col gap-3 sm:flex-row"
      >
        <span className="absolute pointer-events-none left-3 top-3.5 text-muted-foreground">
          <Search size={20} aria-hidden="true" />
        </span>
        <input
          onChange={handleSearch}
          value={searchQuery}
          type="search"
          aria-label={t("searchPlaceholder")}
          placeholder={t("searchPlaceholder")}
          className="h-12 w-full rounded-lg border border-border bg-surface pl-10 pr-4 text-foreground placeholder:text-muted-foreground transition-colors hover:border-muted-foreground/60 focus:border-muted-foreground"
        />
        <Button
          label={t("searchButton")}
          className="h-12 w-full rounded-full px-6 sm:w-fit"
        />
      </form>
      <div className="mt-6 grid gap-4 xl:grid-cols-1">{renderCourses()}</div>
    </div>
  );
}
