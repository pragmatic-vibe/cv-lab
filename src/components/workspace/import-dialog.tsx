"use client";

import { useRef, useState } from "react";
import { FileJson2, UploadCloud } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { parseCVJson } from "@/lib/exporters/fromJson";
import { cn } from "@/lib/utils";
import { useCVStore } from "@/store/cv-store";

export function ImportDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const replaceData = useCVStore((state) => state.replaceData);
  const [errors, setErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const [pending, setPending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setErrors([]);

    if (!file.name.toLowerCase().endsWith(".json")) {
      setErrors(["Choose a .json backup exported from CV Studio."]);
      return;
    }
    if (file.size > 2_000_000) {
      setErrors(["That file is larger than 2 MB. Is it really a CV backup?"]);
      return;
    }

    setPending(true);
    try {
      const raw = await file.text();
      const result = parseCVJson(raw);
      if (result.success) {
        replaceData(result.data);
        onOpenChange(false);
        toast.success("CV imported", {
          description: `${file.name} is now open in your workspace.`,
        });
        if (result.warnings.length > 0) {
          toast.warning("Import notes", {
            description: result.warnings.join(" "),
          });
        }
      } else {
        setErrors(result.errors);
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) setErrors([]);
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Import a CV backup</DialogTitle>
          <DialogDescription>
            Drop a versioned JSON backup. Every field is validated with Zod
            before it replaces your workspace.
          </DialogDescription>
        </DialogHeader>

        <div
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            const file = event.dataTransfer.files[0];
            if (file) void handleFile(file);
          }}
          className={cn(
            "flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-8 text-center transition-colors",
            dragging
              ? "border-primary bg-primary/5"
              : "border-border bg-muted/20",
          )}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
            <UploadCloud className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="text-xs font-medium">
            Drop your .json backup here
          </div>
          <div className="text-[10px] text-muted-foreground">
            or choose a file from disk
          </div>
          <Button
            size="sm"
            variant="outline"
            className="mt-1 h-7 text-[11px]"
            onClick={() => inputRef.current?.click()}
            disabled={pending}
          >
            {pending ? "Reading…" : "Browse files"}
          </Button>
          <input
            ref={inputRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleFile(file);
              event.target.value = "";
            }}
          />
        </div>

        {errors.length > 0 ? (
          <div
            role="alert"
            className="rounded-md border border-destructive/30 bg-destructive/5 p-2.5 text-[11px] text-destructive"
          >
            <div className="mb-1 font-medium">
              We could not import that file:
            </div>
            <ul className="list-disc space-y-0.5 pl-4">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="flex items-start gap-2 rounded-md bg-muted/50 p-2.5 text-[10px] leading-relaxed text-muted-foreground">
          <FileJson2 className="mt-0.5 h-3 w-3 shrink-0" />
          Your data never leaves this browser. Files are parsed locally and
          autosaved to localStorage.
        </div>
      </DialogContent>
    </Dialog>
  );
}
