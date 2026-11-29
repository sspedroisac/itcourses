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
    <div className="rounded border-b border-r border-border bg-surface pr-1 pb-1 shadow-2xs">
      <div className="rounded border-b border-r border-border pr-1 pb-1">
        <div className="rounded border border-border p-4">
          <div className="mb-8 border-b border-border pb-8">
            <ClassButtons
              slug={slug}
              slugClass={slugClass}
              content={courseClass.content}
              slugPrevClass={prevClassSlug}
              slugNextClass={nextClassSlug}
            />
          </div>
          <article className="prose max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {courseClass.content}
            </ReactMarkdown>
          </article>
          <div className="mt-8 border-t border-border pt-8">
            <ClassButtons
              slug={slug}
              slugClass={slugClass}
              content={courseClass.content}
              slugPrevClass={prevClassSlug}
              slugNextClass={nextClassSlug}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
