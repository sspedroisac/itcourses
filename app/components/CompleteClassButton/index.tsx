"use client";

// === Components ===
import { Check } from "lucide-react";

// === Utils ===
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { getProgress, toogleProgress } from "../../lib/progress";
import { useTranslations } from "next-intl";
import { classActionClassName } from "../ClassButtons/styles";
import { CompleteClassButtonProps } from "./types";

// === Component ===
export default function CompleteClassButton({
  slug,
  slugClass,
}: CompleteClassButtonProps) {
  const [completed, setCompleted] = useState(false);
  const t = useTranslations("classButtons");

  useEffect(() => {
    const sync = () => {
      setCompleted(getProgress(slug).includes(slugClass));
    };

    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("progress-updated", sync);

    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("progress-updated", sync);
    };
  }, [slug, slugClass]);

  const handleToggle = () => {
    toogleProgress(slug, slugClass);
    setCompleted(getProgress(slug).includes(slugClass));
    window.dispatchEvent(new Event("progress-updated"));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={t("completeClass")}
      aria-pressed={completed}
      title={completed ? t("uncompleteClass") : t("completeClass")}
      className={twMerge(
        classActionClassName,
        completed && "border-muted-foreground text-primary hover:border-primary",
      )}
    >
      {completed && <Check size={16} aria-hidden="true" />}
    </button>
  );
}
