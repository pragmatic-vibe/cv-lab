"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Check,
  ChevronDown,
  Download,
  FileJson,
  FileText,
  FolderOpen,
  Monitor,
  Moon,
  MoreHorizontal,
  Printer,
  Redo2,
  Sparkles,
  Sun,
  SunMoon,
  Trash2,
  Undo2,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

import { ImportDialog } from "@/components/workspace/import-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useUndoRedo } from "@/hooks/use-undo-redo";
import { downloadText, slugify, todayStamp } from "@/lib/download";
import { toJson, jsonFilename } from "@/lib/exporters/toJson";
import { toMarkdown } from "@/lib/exporters/toMarkdown";
import { useCVStore } from "@/store/cv-store";

export function WorkspaceHeader() {
  const data = useCVStore((state) => state.data);
  const loadSample = useCVStore((state) => state.loadSample);
  const clearAll = useCVStore((state) => state.clearAll);
  const { canUndo, canRedo, undo, redo } = useUndoRedo();
  const { theme, setTheme } = useTheme();

  const [importOpen, setImportOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);

  const exportMarkdown = () => {
    const base = slugify(data.personal.fullName || "cv");
    downloadText(
      toMarkdown(data),
      `${base}-cv-${todayStamp()}.md`,
      "text/markdown",
    );
    toast.success("Markdown exported", {
      description: "Ready for GitHub, Notion, Obsidian or an LLM.",
    });
  };

  const exportJson = () => {
    downloadText(toJson(data), jsonFilename(), "application/json");
    toast.success("JSON backup exported", {
      description: "Versioned and human-readable. Store it anywhere.",
    });
  };

  const exportPdf = () => {
    window.print();
  };

  const confirmClear = () => {
    clearAll();
    setClearOpen(false);
    toast.success("CV cleared", {
      description: "Press ⌘Z / Ctrl+Z if that was a mistake.",
    });
  };

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-3 backdrop-blur">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
          <FileText className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 leading-tight">
          <div className="flex items-center gap-1.5 text-sm font-semibold tracking-tight">
            CV Studio
            <Badge
              variant="secondary"
              className="hidden h-4 px-1 text-[9px] font-normal sm:inline-flex"
            >
              local-first
            </Badge>
          </div>
          <div className="hidden max-w-[220px] truncate text-[10px] text-muted-foreground sm:block">
            {data.personal.fullName.trim() || "Untitled résumé"} · autosaved in
            this browser
          </div>
        </div>
      </div>

      <div className="mx-1 hidden h-5 w-px bg-border sm:block" />

      <div className="flex items-center gap-0.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => undo()}
              disabled={!canUndo}
              aria-label="Undo"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo · ⌘Z</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => redo()}
              disabled={!canRedo}
              aria-label="Redo"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo · ⇧⌘Z</TooltipContent>
        </Tooltip>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <Button
          variant="ghost"
          size="sm"
          className="hidden h-8 gap-1.5 text-xs md:inline-flex"
          onClick={() => setImportOpen(true)}
        >
          <Upload className="h-3.5 w-3.5" />
          Import
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" className="h-8 gap-1.5 text-xs">
              <Download className="h-3.5 w-3.5" />
              Export
              <ChevronDown className="h-3 w-3 opacity-60" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <DropdownMenuLabel>Export résumé</DropdownMenuLabel>
            <DropdownMenuItem onSelect={exportPdf}>
              <Printer />
              <div className="min-w-0">
                <div>PDF</div>
                <div className="truncate text-[10px] text-muted-foreground">
                  Print dialog · selectable, ATS-readable text
                </div>
              </div>
              <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={exportMarkdown}>
              <FileText />
              <div className="min-w-0">
                <div>Markdown</div>
                <div className="truncate text-[10px] text-muted-foreground">
                  Semantic .md for README, Notion or LLMs
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={exportJson}>
              <FileJson />
              <div className="min-w-0">
                <div>JSON backup</div>
                <div className="truncate text-[10px] text-muted-foreground">
                  Versioned, human-readable snapshot
                </div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => setImportOpen(true)}>
              <FolderOpen />
              Import JSON…
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle theme"
            >
              <SunMoon className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuLabel>Appearance</DropdownMenuLabel>
            <DropdownMenuItem onSelect={() => setTheme("light")}>
              <Sun />
              Light
              {theme === "light" ? <Check className="ml-auto h-3 w-3" /> : null}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTheme("dark")}>
              <Moon />
              Dark
              {theme === "dark" ? <Check className="ml-auto h-3 w-3" /> : null}
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTheme("system")}>
              <Monitor />
              System
              {theme === "system" ? (
                <Check className="ml-auto h-3 w-3" />
              ) : null}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Document actions"
            >
              <MoreHorizontal className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Document</DropdownMenuLabel>
            <DropdownMenuItem
              onSelect={() => {
                loadSample();
                toast.success("Sample CV loaded", {
                  description:
                    "A senior engineer résumé with every section filled.",
                });
              }}
            >
              <Sparkles />
              Load sample CV
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setImportOpen(true)}>
              <Upload />
              Import JSON…
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={() => setClearOpen(true)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 />
              Clear all
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <ImportDialog open={importOpen} onOpenChange={setImportOpen} />

      <Dialog open={clearOpen} onOpenChange={setClearOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Clear this CV?</DialogTitle>
            <DialogDescription>
              This removes every section and resets the design. The autosaved
              copy in your browser is overwritten. You can still undo with ⌘Z
              until you reload the page.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setClearOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={confirmClear}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear everything
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
