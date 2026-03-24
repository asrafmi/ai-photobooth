"use client";

import { useStudioStore } from "@/store/studio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Frame } from "@/types";
import { useEffect, useRef } from "react";
import { composePhotoWithFrame } from "@/lib/canvas";

const FRAME_TEMPLATES: Frame[] = [
  { id: "none", name: "Tanpa Frame", src: "", thumbnail: "" },
  { id: "classic-white", name: "Classic White", src: "/frames/frame-classic-white.png", thumbnail: "/frames/frame-classic-white.png" },
  { id: "polaroid", name: "Polaroid", src: "/frames/frame-polaroid.png", thumbnail: "/frames/frame-polaroid.png" },
  { id: "film-strip", name: "Film Strip", src: "/frames/frame-film-strip.png", thumbnail: "/frames/frame-film-strip.png" },
  { id: "minimal-black", name: "Minimal Black", src: "/frames/frame-minimal-black.png", thumbnail: "/frames/frame-minimal-black.png" },
  { id: "vintage", name: "Vintage", src: "/frames/frame-vintage.png", thumbnail: "/frames/frame-vintage.png" },
];

export function FramePicker() {
  const {
    transformedPhoto,
    capturedPhoto,
    selectedFrame,
    setSelectedFrame,
    setFinalPhoto,
    setStep,
  } = useStudioStore();
  const previewRef = useRef<HTMLCanvasElement>(null);

  const photo = transformedPhoto || capturedPhoto;

  useEffect(() => {
    if (!photo) return;

    if (!selectedFrame || selectedFrame.id === "none") {
      setFinalPhoto(photo);
      return;
    }

    composePhotoWithFrame(photo, selectedFrame.src, 1080).then((result) => {
      setFinalPhoto(result);
    });
  }, [photo, selectedFrame, setFinalPhoto]);

  const currentPhoto = useStudioStore((s) => s.finalPhoto) || photo;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Preview */}
      {currentPhoto && (
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-xl overflow-hidden shadow-lg">
          <img
            src={currentPhoto}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <canvas ref={previewRef} className="hidden" />

      <h3 className="text-lg font-semibold">Pilih Frame</h3>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 w-full max-w-2xl">
        {FRAME_TEMPLATES.map((frame) => (
          <Card
            key={frame.id}
            className={cn(
              "cursor-pointer p-2 text-center transition-all hover:scale-105",
              selectedFrame?.id === frame.id && "ring-2 ring-primary shadow-lg"
            )}
            onClick={() =>
              setSelectedFrame(frame.id === "none" ? null : frame)
            }
          >
            {frame.id === "none" ? (
              <div className="aspect-square bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                None
              </div>
            ) : (
              <div className="aspect-square bg-muted rounded flex items-center justify-center overflow-hidden">
                {frame.thumbnail ? (
                  <img
                    src={frame.thumbnail}
                    alt={frame.name}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-muted-foreground">
                    {frame.name}
                  </span>
                )}
              </div>
            )}
            <div className="text-xs font-medium mt-1">{frame.name}</div>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={() => setStep(2)}>
          Kembali
        </Button>
        <Button size="lg" className="px-8" onClick={() => setStep(4)}>
          Lanjut
        </Button>
      </div>
    </div>
  );
}
