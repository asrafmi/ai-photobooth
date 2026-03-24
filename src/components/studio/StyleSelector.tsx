"use client";

import { useStudioStore } from "@/store/studio";
import { AI_STYLES } from "@/lib/styles";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { resizeImage } from "@/lib/canvas";

export function StyleSelector() {
  const {
    capturedPhoto,
    selectedStyle,
    setSelectedStyle,
    setTransformedPhoto,
    setStep,
    setIsTransforming,
    setTransformError,
  } = useStudioStore();

  const handleTransform = async () => {
    if (!capturedPhoto || !selectedStyle) return;

    setIsTransforming(true);
    setTransformError(null);

    try {
      const resized = await resizeImage(capturedPhoto, 800, 800, 0.8);

      const res = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: resized,
          styleId: selectedStyle.id,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Transform failed");

      setTransformedPhoto(data.image);
      setStep(3);
    } catch (err) {
      setTransformError(
        err instanceof Error ? err.message : "Gagal mentransform foto"
      );
    } finally {
      setIsTransforming(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Preview foto */}
      {capturedPhoto && (
        <div className="w-40 h-40 rounded-xl overflow-hidden">
          <img
            src={capturedPhoto}
            alt="Captured"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h3 className="text-lg font-semibold">Pilih Style AI</h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 w-full max-w-2xl">
        {AI_STYLES.map((style) => (
          <Card
            key={style.id}
            className={cn(
              "relative cursor-pointer p-3 text-center transition-all hover:scale-105",
              selectedStyle?.id === style.id &&
                "ring-2 ring-primary shadow-lg"
            )}
            onClick={() => setSelectedStyle(style)}
          >
            <div className="text-3xl mb-1">{style.emoji}</div>
            <div className="text-sm font-medium">{style.name}</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {style.description}
            </div>
            {style.isPremium && (
              <Badge variant="secondary" className="absolute top-1 right-1 text-[10px]">
                Premium
              </Badge>
            )}
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => useStudioStore.getState().setStep(1)}>
          Kembali
        </Button>
        <Button
          size="lg"
          className="px-8"
          disabled={!selectedStyle}
          onClick={handleTransform}
        >
          Transform!
        </Button>
      </div>
    </div>
  );
}
