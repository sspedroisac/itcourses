// === Component ===
import { ArrowRightIcon } from "lucide-react";

// === Utils ===
import { Link } from "@/i18n/navigation";
import { SectionInfoProps } from "./types";

// === Component ===
export default function SectionInfo({
  title,
  description,
  showLink = true,
  linkText,
  linkHref,
}: SectionInfoProps) {
  return (
    <section className="bg-background text-olive">
      <div className="flex flex-col justify-between items-center md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-center md:text-left">
            {title}
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground text-center md:text-left">
            {description}
          </p>
        </div>

        {showLink && (
          <Link
            href={{
              pathname: linkHref || "/",
            }}
            className="group mt-4 flex items-center gap-2 rounded-sm text-primary underline-offset-4 hover:underline md:mt-0"
          >
            {linkText} <ArrowRightIcon aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </section>
  );
}
