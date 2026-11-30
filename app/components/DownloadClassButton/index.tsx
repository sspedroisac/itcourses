"use client";

// === Components ===
import Button from "../Button";
import { Download } from "lucide-react";

// === Utils ===
import { jsPDF } from "jspdf";
import { useTranslations } from "next-intl";
import { DownloadClassButtonProps } from "./types";

const markdownToText = (markdown: string) =>
  markdown
    .replace(/```[^\n]*\n([\s\S]*?)```/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1$2")
    .replace(/(^|[^_])_([^_]+)_/g, "$1$2")
    .replace(/~~([^~]+)~~/g, "$1")
    .replace(/^\s*[-*+]\s+/gm, "- ")
    .replace(/\|/g, " ")
    .trim();

// === Component ===
export default function DownloadClassButton({
  slug,
  slugClass,
  content,
}: DownloadClassButtonProps) {
  const t = useTranslations("classButtons");
  const buttonsClass =
    "items-center justify-center rounded border border-border text-gray.300 text-sm hover:bg-gray.100 hover:text-gray.700";

  const handleDownload = () => {
    const doc = new jsPDF();
    const margin = 20;
    const pageHeight = doc.internal.pageSize.getHeight();
    const textWidth = doc.internal.pageSize.getWidth() - margin * 2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(slugClass.replace(/-/g, " "), margin, 24);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    const lines: string[] = doc.splitTextToSize(
      markdownToText(content),
      textWidth,
    );
    let y = 38;

    for (const line of lines) {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin + 4;
      }

      doc.text(line, margin, y);
      y += 6;
    }

    doc.save(`${slug}-${slugClass}.pdf`);
  };

  return (
    <Button
      icon={<Download size={16} />}
      type="text"
      className={buttonsClass}
      ariaLabel={t("downloadClass")}
      onClick={handleDownload}
    />
  );
}
