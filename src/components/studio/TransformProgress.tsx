"use client";

import { useEffect, useState } from "react";
import { useStudioStore } from "@/store/studio";
import { LOADING_MESSAGES } from "@/lib/styles";
import { Button } from "@/components/ui/button";

export function TransformProgress() {
  const { selectedStyle, isTransforming, transformError, setIsTransforming, setTransformError, setStep } =
    useStudioStore();
  const [msgIndex, setMsgIndex] = useState(0);

  const messages = selectedStyle
    ? LOADING_MESSAGES[selectedStyle.id] || ["Memproses..."]
    : ["Memproses..."];

  useEffect(() => {
    if (!isTransforming) return;
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isTransforming, messages.length]);

  if (transformError) {
    return (
      <div className="flex flex-col items-center gap-4 py-12">
        <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 max-w-md">
          <p className="font-medium">{transformError}</p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => {
              setTransformError(null);
              setStep(2);
            }}
          >
            Pilih Style Lain
          </Button>
          <Button
            onClick={() => {
              setTransformError(null);
              setIsTransforming(true);
              // Re-trigger transform from StyleSelector
              setStep(2);
            }}
          >
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }

  if (!isTransforming) return null;

  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          {selectedStyle?.emoji}
        </div>
      </div>
      <p className="text-lg font-medium text-muted-foreground animate-pulse">
        {messages[msgIndex]}
      </p>
    </div>
  );
}
