// === Utils ===
import { ButtonProps } from "./types";
import { twMerge } from "tailwind-merge";

// === Component ===
export default function Button({
  onClick,
  disabled,
  type,
  label,
  className,
  icon,
  ariaLabel,
}: ButtonProps) {
  let buttonClass =
    "cursor-pointer flex items-center justify-center gap-2 flex-row transition-colors rounded-md py-2 px-4 font-bold";

  if (type === "outlined") {
    buttonClass += " bg-transparent border border-border text-primary hover:bg-surface-muted";
  } else if (type === "text") {
    buttonClass += " bg-transparent text-primary hover:bg-surface-muted";
  } else {
    buttonClass += " bg-button text-on-button hover:bg-button-hover";
  }

  return (
    <button
      onClick={onClick}
      className={twMerge(buttonClass, className)}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {icon}
      {label && <span>{label}</span>}
    </button>
  );
}
