"use client";

// === Components ===
import Button from "../Button";
import { classActionClassName } from "./styles";
import { Edit } from "lucide-react";
import CompleteClassButton from "../CompleteClassButton";
import DownloadClassButton from "../DownloadClassButton";
import NextClassButton from "../NextClassButton";
import PrevClassButton from "../PrevClassButton";

// === Utils ===
import siteConfig from "../../config/site";
import { useLocale } from "next-intl";
import { ClassButtonsProps } from "./types";
import { useTranslations } from "next-intl";

// === Component ===
const ClassButtons = ({
  slug,
  slugClass,
  content,
  slugPrevClass,
  slugNextClass,
}: ClassButtonsProps) => {
  const currentLocale = useLocale();
  const t = useTranslations("classButtons");

  const handleEdit = () => {
    window.open(
      `${siteConfig.github.url}/tree/main/content/${currentLocale}/courses/${slug}/${slugClass}.md`,
      "_blank",
    );
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex gap-2">
        {slugClass && <CompleteClassButton slug={slug} slugClass={slugClass} />}

        <Button
          icon={
            <Edit
              size={16}
              aria-hidden="true"
            />
          }
          type="text"
          className={classActionClassName}
          ariaLabel={t("edit")}
          onClick={handleEdit}
        />

        {content && slugClass && (
          <DownloadClassButton
            slug={slug}
            slugClass={slugClass}
            content={content}
          />
        )}
      </div>

      <div className="flex gap-2">
        <PrevClassButton slug={slug} prevClassSlug={slugPrevClass} />
        <NextClassButton slug={slug} nextClassSlug={slugNextClass} />
      </div>
    </div>
  );
};

export default ClassButtons;
