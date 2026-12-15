"use client";

import { EditorPanel } from "@/components/editor/editor-panel";
import { PrintSheet } from "@/components/preview/a4-paper";
import { CVPreview } from "@/components/preview/cv-preview";
import { WorkspaceHeader } from "@/components/workspace/header";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useCVStore } from "@/store/cv-store";

export default function HomePage() {
  const data = useCVStore((state) => state.data);
  const stacked = useMediaQuery("(max-width: 1023px)");
  useKeyboardShortcuts();

  return (
    <>
      <div className="app-shell flex h-dvh flex-col overflow-hidden bg-background text-foreground">
        <WorkspaceHeader />

        <main className="min-h-0 flex-1">
          <ResizablePanelGroup
            key={stacked ? "vertical" : "horizontal"}
            direction={stacked ? "vertical" : "horizontal"}
            className="h-full"
          >
            <ResizablePanel
              defaultSize={stacked ? 52 : 44}
              minSize={28}
              className="min-h-0"
            >
              <EditorPanel />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel
              defaultSize={stacked ? 48 : 56}
              minSize={30}
              className="min-h-0"
            >
              <CVPreview data={data} />
            </ResizablePanel>
          </ResizablePanelGroup>
        </main>

        <footer className="hidden h-6 shrink-0 items-center justify-between border-t px-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground/70 md:flex">
          <span>CV Studio · schema v1</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              autosaved locally
            </span>
            <span>⌘Z undo · ⇧⌘Z redo</span>
          </span>
        </footer>
      </div>

      <PrintSheet data={data} />
    </>
  );
}
