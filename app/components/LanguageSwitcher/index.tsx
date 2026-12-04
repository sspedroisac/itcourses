"use client";

// === Components ===
import Dropdown from "../Dropdown";
import { ChevronDown } from "lucide-react";

// === Utils ===
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

// === Component ===
export default function LanguageSwitcher() {
  const currentLocale = useLocale();

  const options = [
    { value: "en", label: "EN" },
    { value: "pt-BR", label: "PT-BR" },
  ];

  const optionsClass =
    "flex w-[88px] cursor-pointer bg-surface px-2 py-1 text-left rounded-sm text-foreground whitespace-nowrap transition-colors hover:bg-surface-muted";

  const trigger = (
    <span className="flex items-center gap-1 whitespace-nowrap text-xs font-semibold">
      {options.find((option) => option.value === currentLocale)?.label}
      <ChevronDown size={12} aria-hidden="true" />
    </span>
  );

  return (
    <div className="flex items-center gap-2">
      <Dropdown trigger={trigger} className="rounded-md">
        <div className="flex flex-col w-fit">
          {options.map((option) => (
            <Link
              key={option.value}
              className={optionsClass}
              aria-current={currentLocale === option.value ? "true" : undefined}
              href="/"
              locale={option.value}
            >
              {option.label}
            </Link>
          ))}
        </div>
      </Dropdown>
    </div>
  );
}
