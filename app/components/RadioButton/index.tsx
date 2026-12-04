"use client";

// === Utils ===
import { RadioButtonProps } from "./types";

// === Component ===
export default function RadioButton({
  label,
  checked,
  onChange,
  className,
}: RadioButtonProps) {
  const handleChange = () => {
    if (onChange) {
      onChange(!checked);
    }
  };

  return (
    <button
      className="group flex cursor-pointer items-center gap-4 rounded-sm"
      onClick={handleChange}
    >
      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary">
        {checked && <div className="w-3 h-3 bg-primary rounded-full" />}
      </div>
      <span className={className}>{label}</span>
    </button>
  );
}
