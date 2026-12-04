"use client";

// === Utils ===
import { twMerge } from "tailwind-merge";
import { DropdownProps } from "./types";
import { useState } from "react";

// === Component ===
export default function Dropdown({
  children,
  trigger,
  className,
  contentClassName,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const wrapperClass =
    "relative rounded-md";

  const contentWrapperClass =
    "absolute top-full right-0 z-10 mt-2 w-fit rounded-md border border-border bg-surface px-2 py-1 text-foreground shadow-lg";

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className={className ? twMerge(wrapperClass, className) : wrapperClass}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        className="flex min-h-10 cursor-pointer items-center rounded-md border border-border bg-surface px-2 transition-colors hover:border-muted-foreground hover:bg-surface-muted aria-expanded:bg-surface-muted"
        onClick={toggleDropdown}
      >
        {trigger}
      </button>
      {isOpen && (
        <div className={twMerge(contentWrapperClass, contentClassName)}>
          {children}
        </div>
      )}
    </div>
  );
}
