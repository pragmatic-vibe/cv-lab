"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { FileText, Printer, ZoomIn } from "lucide-react";

import { A4Paper, A4_HEIGHT_PX, A4_WIDTH_PX } from "./a4-paper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { TEMPLATE_META } from "@/lib/theme";
import type { CVData } from "@/types/cv";

type ZoomValue = "0.75" | "1" | "1.25" | "fit";

const ZOOM_OPTIONS: { value: ZoomValue; label: string }[] = [
  { value: "0.75", label: "75%" },
  { value: "1", label: "100%" },
  { value: "1.25", label: "125%" },
  { value: "fit", label: "Fit to screen" },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function CVPreview({ data }: { data: CVData }) {
  const [zoom, setZoom] = useState<ZoomValue>("fit");
  const [fitScale, setFitScale] = useState(0.75);
  const [pageCount, setPageCount] = useState(1);
  const [paperHeight, setPaperHeight] = useState(A4_HEIGHT_PX);
  const viewportRef = useRef<HTMLDivElement>(null);
  const paperHostRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const update = () => {
      const available = element.clientWidth - 48;
      setFitScale(clamp(available / A4_WIDTH_PX, 0.35, 1.5));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const element = paperHostRef.current;
    if (!element) return;
    const update = () => setPaperHeight(element.offsetHeight);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const scale = zoom === "fit" ? fitScale : Number(zoom);
  const onPageCountChange = useCallback(
    (count: number) => setPageCount(count),
    [],
  );
  const templateName = TEMPLATE_META[data.theme.template].name;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b bg-background/80 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <ZoomIn className="h-3.5 w-3.5 text-muted-foreground" />
          <Select
            value={zoom}
            onValueChange={(value) => setZoom(value as ZoomValue)}
          >
            <SelectTrigger
              className="h-7 w-[126px] text-xs"
              aria-label="Preview zoom"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ZOOM_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Badge
          variant="outline"
          className="h-6 gap-1 font-mono text-[10px] font-normal"
        >
          <FileText className="h-3 w-3" />
          {pageCount} {pageCount === 1 ? "page" : "pages"}
        </Badge>

        <Badge
          variant="secondary"
          className="hidden h-6 text-[10px] font-normal sm:inline-flex"
        >
          {templateName}
        </Badge>

        <span className="ml-auto font-mono text-[10px] text-muted-foreground">
          A4 · 210 × 297 mm
        </span>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => window.print()}
              aria-label="Print or save as PDF"
            >
              <Printer className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Print / Save as PDF</TooltipContent>
        </Tooltip>
      </div>

      <div
        ref={viewportRef}
        className="editor-grid thin-scrollbar relative flex-1 overflow-auto p-6"
      >
        <div
          className="mx-auto"
          style={{
            width: A4_WIDTH_PX * scale,
            height: paperHeight * scale,
          }}
        >
          <div
            ref={paperHostRef}
            style={{
              width: A4_WIDTH_PX,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            <A4Paper
              data={data}
              onPageCountChange={onPageCountChange}
              className="border border-black/10 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
