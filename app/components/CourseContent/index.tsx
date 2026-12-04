// === Components ===
import ReactMarkdown from "react-markdown";
import ClassButtons from "../ClassButtons";

// === utils ===
import { CourseContentProps } from "./types";
import {
  getClass,
  getNextClassSlug,
  getPrevClassSlug,
} from "../../lib/courses";
import remarkGfm from "remark-gfm";

// === Component ===
export default async function CourseContent({
  slug,
  slugClass,
  locale,
}: CourseContentProps) {
  const courseClass = await getClass(slug, slugClass, locale);
  const nextClassSlug = await getNextClassSlug(slug, slugClass, locale);
  const prevClassSlug = await getPrevClassSlug(slug, slugClass, locale);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="border-b border-border bg-surface-muted px-4 py-3 sm:px-6">
        <ClassButtons
          slug={slug}
          slugClass={slugClass}
          content={courseClass.content}
          slugPrevClass={prevClassSlug}
          slugNextClass={nextClassSlug}
        />
      </div>
      <article className="prose mx-auto max-w-[76ch] px-5 py-8 prose-headings:tracking-tight prose-h1:font-semibold prose-pre:border prose-pre:border-border sm:px-8 sm:py-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {courseClass.content}
        </ReactMarkdown>
      </article>
      <div className="border-t border-border bg-surface-muted px-4 py-3 sm:px-6">
        <ClassButtons
          slug={slug}
          slugClass={slugClass}
          content={courseClass.content}
          slugPrevClass={prevClassSlug}
          slugNextClass={nextClassSlug}
        />
      </div>
    </div>
  );
}
