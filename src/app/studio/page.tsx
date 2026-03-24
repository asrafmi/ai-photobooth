"use client";

import { useStudioStore } from "@/store/studio";
import { CameraCapture } from "@/components/studio/CameraCapture";
import { StyleSelector } from "@/components/studio/StyleSelector";
import { TransformProgress } from "@/components/studio/TransformProgress";
import { FramePicker } from "@/components/studio/FramePicker";
import { DownloadShare } from "@/components/studio/DownloadShare";
import { cn } from "@/lib/utils";
import Link from "next/link";

const STEPS = [
  { num: 1, label: "Foto" },
  { num: 2, label: "Style AI" },
  { num: 3, label: "Frame" },
  { num: 4, label: "Download" },
] as const;

export default function StudioPage() {
  const { currentStep, isTransforming } = useStudioStore();

  return (
    <div className="min-h-screen bg-[#FEFCF9] flex flex-col">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight">
            AI Photobooth
          </Link>
        </div>
      </header>

      {/* Steps indicator */}
      <div className="max-w-2xl mx-auto w-full px-4 pt-8 pb-4">
        <div className="flex items-center justify-between">
          {STEPS.map((step, i) => (
            <div key={step.num} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                    currentStep >= step.num
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {step.num}
                </div>
                <span className="text-xs mt-1 text-muted-foreground">
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 mx-2 transition-colors",
                    currentStep > step.num ? "bg-primary" : "bg-muted"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8">
        {isTransforming && <TransformProgress />}

        {!isTransforming && (
          <>
            {currentStep === 1 && <CameraCapture />}
            {currentStep === 2 && <StyleSelector />}
            {currentStep === 3 && <FramePicker />}
            {currentStep === 4 && <DownloadShare />}
          </>
        )}
      </main>
    </div>
  );
}
