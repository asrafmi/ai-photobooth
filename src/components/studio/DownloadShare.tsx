"use client";

import { useStudioStore } from "@/store/studio";
import { Button } from "@/components/ui/button";
import { base64ToBlob } from "@/lib/canvas";

export function DownloadShare() {
  const { finalPhoto, transformedPhoto, capturedPhoto, reset, setStep } =
    useStudioStore();

  const photo = finalPhoto || transformedPhoto || capturedPhoto;

  const downloadPNG = () => {
    if (!photo) return;
    const a = document.createElement("a");
    a.href = photo;
    a.download = `photobooth-${Date.now()}.png`;
    a.click();
  };

  const downloadJPEG = () => {
    if (!photo) return;
    // Convert to JPEG via canvas
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/jpeg", 0.92);
      a.download = `photobooth-${Date.now()}.jpg`;
      a.click();
    };
    img.src = photo;
  };

  const copyToClipboard = async () => {
    if (!photo) return;
    try {
      const blob = base64ToBlob(photo);
      await navigator.clipboard.write([
        new ClipboardItem({ [blob.type]: blob }),
      ]);
    } catch {
      // Fallback: not all browsers support clipboard image
    }
  };

  const share = async () => {
    if (!photo || !navigator.share) return;
    try {
      const blob = base64ToBlob(photo);
      const file = new File([blob], "photobooth.png", { type: "image/png" });
      await navigator.share({ files: [file], title: "AI Photobooth" });
    } catch {
      // User cancelled or not supported
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {photo && (
        <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={photo}
            alt="Final result"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h3 className="text-lg font-semibold">Foto Kamu Siap!</h3>

      <div className="flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={downloadPNG}>
          Download PNG
        </Button>
        <Button size="lg" variant="outline" onClick={downloadJPEG}>
          Download JPEG
        </Button>
        <Button size="lg" variant="outline" onClick={copyToClipboard}>
          Copy
        </Button>
        {typeof window !== "undefined" && "share" in navigator && (
          <Button size="lg" variant="outline" onClick={share}>
            Share
          </Button>
        )}
      </div>

      <div className="flex gap-3 mt-4">
        <Button variant="outline" onClick={() => setStep(3)}>
          Kembali
        </Button>
        <Button
          variant="secondary"
          size="lg"
          onClick={reset}
        >
          Foto Lagi!
        </Button>
      </div>
    </div>
  );
}
