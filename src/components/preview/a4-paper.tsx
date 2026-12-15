"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import { CVTemplate } from "@/components/templates";
import {
  ACCENTS,
  FONT_PAIRINGS,
  FONT_SCALE_PX,
  TEMPLATE_PAGE_PADDING_MM,
} from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { CVData } from "@/types/cv";

const MM_TO_PX = 96 / 25.4;
export const A4_WIDTH_PX = 210 * MM_TO_PX;
export const A4_HEIGHT_PX = 297 * MM_TO_PX;

type CVStyleVars = CSSProperties & {
  "--cv-accent": string;
  "--cv-accent-soft": string;
  "--cv-font-heading": string;
  "--cv-font-mono": string;
};

export function cvPaperStyle(data: CVData): CVStyleVars {
  const { theme } = data;
  const accent = ACCENTS[theme.accent];
  const fonts = FONT_PAIRINGS[theme.fontPairing];
  return {
    "--cv-accent": accent.hex,
    "--cv-accent-soft": accent.soft,
    "--cv-font-heading": fonts.heading,
    "--cv-font-mono": fonts.mono,
    fontFamily: fonts.sans,
    fontSize: FONT_SCALE_PX[theme.fontScale],
  };
}

export function A4Paper({
  data,
  showPageBreaks = true,
  onPageCountChange,
  className,
}: {
  data: CVData;
  showPageBreaks?: boolean;
  onPageCountChange?: (count: number) => void;
  className?: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);
  const { theme } = data;
  const paddingMm = TEMPLATE_PAGE_PADDING_MM[theme.template];
  const paddingPx = paddingMm * MM_TO_PX;
  const usableHeight = A4_HEIGHT_PX - paddingPx * 2;

  useLayoutEffect(() => {
    const element = contentRef.current;
    if (!element) return;

    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const height = element.offsetHeight;
      const count = Math.max(
        1,
        Math.ceil((height - paddingPx * 2) / usableHeight),
      );
      setPageCount(count);
      onPageCountChange?.(count);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    void document.fonts?.ready.then(measure).catch(() => undefined);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [paddingPx, usableHeight, onPageCountChange]);

  return (
    <div
      className={cn("cv-paper relative", className)}
      style={cvPaperStyle(data)}
    >
      <div ref={contentRef}>
        <CVTemplate
          templateId={theme.template}
          data={data}
          theme={theme}
        />
      </div>
      {showPageBreaks
        ? Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => (
            <div
              key={index}
              className="cv-page-break"
              data-label={`Page ${index + 2} begins`}
              style={{ top: paddingPx + (index + 1) * usableHeight }}
            />
          ))
        : null}
    </div>
  );
}

export function PrintSheet({ data }: { data: CVData }) {
  return (
    <div className="print-only print-sheet" aria-hidden>
      <A4Paper
        data={data}
        showPageBreaks={false}
        className="border-0 shadow-none"
      />
    </div>
  );
}
