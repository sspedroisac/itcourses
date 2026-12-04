"use client";

// === Components ===
import { classActionClassName } from "../ClassButtons/styles";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

// === Utils ===
import { useTranslations } from "next-intl";
import { NextClassButtonProps } from "./types";

// === Component ===
export default function NextClassButton({
  slug,
  nextClassSlug,
}: NextClassButtonProps) {
  const t = useTranslations("classButtons");

  if (!nextClassSlug) return null;

  return (
    <Link
      href={{
        pathname: "/courses/[slug]/[class]",
        params: { slug, class: nextClassSlug },
      }}
      aria-label={t("nextClass")}
      title={t("nextClass")}
      className={classActionClassName}
    >
      <ArrowRight
        size={16}
        aria-hidden="true"
      />
    </Link>
  );
}
