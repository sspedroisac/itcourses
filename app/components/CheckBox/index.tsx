"use client";

// === Components ===
import { Check } from "lucide-react";

// === Utils ===
import { CheckBoxProps } from "./types";
import { twMerge } from "tailwind-merge";

// === Component ===
export default function CheckBox({ label, checked, onChange }: CheckBoxProps) {
  const handleChange = () => {
    if (onChange) {
      onChange(!checked);
    }
  };

  return (
    <button
      className="group flex cursor-pointer items-start gap-4 rounded-sm"
      onClick={handleChange}
    >
      <div
        className={twMerge(
          "flex-shrink-0 flex h-5 w-5 items-center justify-center rounded border border-border transition-colors group-hover:border-primary",
          checked && "bg-primary",
        )}
      >
        {checked && <Check className="text-on-button" size={16} />}
      </div>

      <span className="text-left">{label}</span>
    </button>
  );
}
