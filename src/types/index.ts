export interface AIStyle {
  id: string;
  name: string;
  description: string;
  emoji: string;
  prompt: string;
  isPremium: boolean;
}

export interface Frame {
  id: string;
  name: string;
  src: string;
  thumbnail: string;
}

export type StudioStep = 1 | 2 | 3 | 4;

export interface StudioStore {
  currentStep: StudioStep;
  capturedPhoto: string | null;
  transformedPhoto: string | null;
  selectedStyle: AIStyle | null;
  selectedFrame: Frame | null;
  finalPhoto: string | null;
  isTransforming: boolean;
  transformError: string | null;

  setStep: (step: StudioStep) => void;
  setCapturedPhoto: (photo: string) => void;
  setTransformedPhoto: (photo: string | null) => void;
  setSelectedStyle: (style: AIStyle) => void;
  setSelectedFrame: (frame: Frame | null) => void;
  setFinalPhoto: (photo: string) => void;
  setIsTransforming: (v: boolean) => void;
  setTransformError: (e: string | null) => void;
  reset: () => void;
}
