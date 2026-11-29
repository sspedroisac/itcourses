"use client";

// === Components ===
import { Check } from "lucide-react";

// === Utils ===
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { getProgress, toogleProgress } from "../../lib/progress";
import { useTranslations } from "next-intl";
import Button from "../Button";
import { CompleteClassButtonProps } from "./types";

// === Component ===
export default function CompleteClassButton({
  slug,
  slugClass,
}: CompleteClassButtonProps) {
  const [completed, setCompleted] = useState(false);
  const t = useTranslations("classButtons");

  const buttonsClass =
    "items-center justify-center rounded border border-border text-gray.300 text-sm hover:bg-gray.100 hover:text-gray.700";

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
    <Button
      onClick={handleToggle}
      className={buttonsClass}
      type="outlined"
      icon={
        <div
          aria-label={completed ? t("uncompleteClass") : t("completeClass")}
          className="flex items-start cursor-pointer"
          // onClick={handleToggle}
        >
          <div
            className={twMerge(
              "flex-shrink-0 flex h-5 w-5 items-center justify-center rounded border border-border",
              completed && "bg-primary",
            )}
          >
            {completed && <Check className="text-white" size={16} />}
          </div>
        </div>
      }
    />
  );
}
