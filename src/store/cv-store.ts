"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { temporal } from "zundo";

import { createEmptyCV } from "@/lib/cv-defaults";
import { debounce } from "@/lib/debounce";
import { sampleCV } from "@/lib/sample-data";
import type { CVData } from "@/types/cv";

export type SetDataInput = CVData | ((previous: CVData) => CVData);

export type CVStore = {
  data: CVData;
  setData: (input: SetDataInput) => void;
  replaceData: (data: CVData) => void;
  loadSample: () => void;
  clearAll: () => void;
};

export const useCVStore = create<CVStore>()(
  temporal(
    persist(
      (set) => ({
        data: createEmptyCV(),
        setData: (input) =>
          set((state) => ({
            data:
              typeof input === "function"
                ? (input as (previous: CVData) => CVData)(state.data)
                : input,
          })),
        replaceData: (data) => set({ data }),
        loadSample: () => set({ data: sampleCV }),
        clearAll: () => set({ data: createEmptyCV() }),
      }),
      {
        name: "cv-creator-document-v1",
        version: 1,
        partialize: (state) => ({ data: state.data }),
        skipHydration: true,
      },
    ),
    {
      limit: 100,
      partialize: (state) => ({ data: state.data }),
      equality: (pastState, currentState) =>
        pastState.data === currentState.data,
      handleSet: (handleSet) =>
        debounce((state) => {
          handleSet(state);
        }, 350),
    },
  ),
);
