import { create } from "zustand";
import { StudioStore, StudioStep } from "@/types";

export const useStudioStore = create<StudioStore>((set) => ({
  currentStep: 1,
  capturedPhoto: null,
  transformedPhoto: null,
  selectedStyle: null,
  selectedFrame: null,
  finalPhoto: null,
  isTransforming: false,
  transformError: null,

  setStep: (step: StudioStep) => set({ currentStep: step }),
  setCapturedPhoto: (photo: string) => set({ capturedPhoto: photo }),
  setTransformedPhoto: (photo: string | null) => set({ transformedPhoto: photo }),
  setSelectedStyle: (style) => set({ selectedStyle: style }),
  setSelectedFrame: (frame) => set({ selectedFrame: frame }),
  setFinalPhoto: (photo: string) => set({ finalPhoto: photo }),
  setIsTransforming: (v: boolean) => set({ isTransforming: v }),
  setTransformError: (e: string | null) => set({ transformError: e }),
  reset: () =>
    set({
      currentStep: 1,
      capturedPhoto: null,
      transformedPhoto: null,
      selectedStyle: null,
      selectedFrame: null,
      finalPhoto: null,
      isTransforming: false,
      transformError: null,
    }),
}));
