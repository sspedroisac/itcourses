import type { MetadataRoute } from "next";

// === Utils ===
import siteConfig from "./config/site";
import { getCourses } from "./lib/courses";
import { routing } from "@/i18n/routing";

// === Types ===
type Locale = (typeof routing.locales)[number];
type Pathname = keyof typeof routing.pathnames;
type Page = {
  pathname: Pathname;
  params: Record<string, string>;
  locales: Locale[];
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

// === Helpers ===
const getPathname = (
  pathname: Pathname,
  locale: Locale,
  params: Record<string, string> = {},
) => {
  const pattern = routing.pathnames[pathname];

  if (typeof pattern === "string") return pattern;

  return pattern[locale].replace(/\[([^\]]+)\]/g, (_, key: string) =>
    encodeURIComponent(params[key] ?? ""),
  );
};

const getUrl = (
  pathname: Pathname,
  locale: Locale,
  params: Record<string, string> = {},
) => {
  const path = getPathname(pathname, locale, params);

  return new URL(
    `${locale}${path === "/" ? "" : path}`,
    `${siteConfig.url}/`,
  ).toString();
};

// === Sitemap ===
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = new Map<string, Page>();

  const addPage = (
    pathname: Pathname,
    params: Record<string, string>,
    locale: Locale,
    changeFrequency: Page["changeFrequency"],
    priority: number,
  ) => {
    const key = `${pathname}:${JSON.stringify(params)}`;
    const page = pages.get(key);

    if (page) {
      if (!page.locales.includes(locale)) page.locales.push(locale);
      return;
    }

    pages.set(key, {
      pathname,
      params,
      locales: [locale],
      changeFrequency,
      priority,
    });
  };

  for (const locale of routing.locales) {
    addPage("/", {}, locale, "weekly", 1);
    addPage("/courses", {}, locale, "weekly", 0.9);

    const courses = await getCourses(undefined, locale);

    for (const course of courses) {
      addPage(
        "/courses/[slug]",
        { slug: course.slug },
        locale,
        "weekly",
        0.8,
      );
      addPage(
        "/courses/[slug]/[class]",
        { slug: course.slug, class: "index" },
        locale,
        "weekly",
        0.8,
      );

      const modules = course.modules as { classes: { slug: string }[] }[];

      for (const courseModule of modules) {
        for (const courseClass of courseModule.classes) {
          addPage(
            "/courses/[slug]/[class]",
            { slug: course.slug, class: courseClass.slug },
            locale,
            "monthly",
            0.6,
          );
        }
      }
    }
  }

  return Array.from(pages.values()).map((page) => {
    const canonicalLocale = page.locales.includes(routing.defaultLocale)
      ? routing.defaultLocale
      : page.locales[0];

    return {
      url: getUrl(page.pathname, canonicalLocale, page.params),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: {
          ...Object.fromEntries(
            page.locales.map((locale) => [
              locale,
              getUrl(page.pathname, locale, page.params),
            ]),
          ),
          "x-default": getUrl(page.pathname, canonicalLocale, page.params),
        },
      },
    };
  });
}
