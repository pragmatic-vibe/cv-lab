"use client";

import { useStore } from "zustand";

import { useCVStore } from "@/store/cv-store";

export function useUndoRedo() {
  const canUndo = useStore(
    useCVStore.temporal,
    (state) => state.pastStates.length > 0,
  );
  const canRedo = useStore(
    useCVStore.temporal,
    (state) => state.futureStates.length > 0,
  );
  const undo = useStore(useCVStore.temporal, (state) => state.undo);
  const redo = useStore(useCVStore.temporal, (state) => state.redo);
  const clearHistory = useStore(
    useCVStore.temporal,
    (state) => state.clear,
  );

  return { canUndo, canRedo, undo, redo, clearHistory };
}
