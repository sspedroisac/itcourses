// === Utils ===
import { twMerge } from "tailwind-merge";
import { SectionWrapperProps } from "./types";

// === Component ===
export default function SectionWrapper({
  children,
  className,
  classNameInner,
}: SectionWrapperProps) {
  return (
    <div className={twMerge("w-full", className)}>
      <div
        className={twMerge("mx-auto w-full max-w-site-w border-x border-border px-6 py-12 sm:px-12 lg:px-16 lg:py-16", classNameInner)}
      >
        {children}
      </div>
    </div>
  );
}
