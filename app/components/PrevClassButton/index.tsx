"use client";

// === Components ===
import { classActionClassName } from "../ClassButtons/styles";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

// === Utils ===
import { useTranslations } from "next-intl";
import { PrevClassButtonProps } from "./types";

// === Component ===
export default function PrevClassButton({
  slug,
  prevClassSlug,
}: PrevClassButtonProps) {
  const t = useTranslations("classButtons");

  if (!prevClassSlug) return null;

  return (
    <Link
      href={{
        pathname: "/courses/[slug]/[class]",
        params: { slug, class: prevClassSlug },
      }}
      aria-label={t("prevClass")}
      title={t("prevClass")}
      className={classActionClassName}
    >
      <ArrowLeft
        size={16}
        aria-hidden="true"
      />
    </Link>
  );
}
