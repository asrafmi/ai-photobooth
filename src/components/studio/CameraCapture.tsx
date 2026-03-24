"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useStudioStore } from "@/store/studio";

export function CameraCapture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [countdown, setCountdown] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const { setCapturedPhoto, setStep } = useStudioStore();

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      setReady(false);
      stopCamera();

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 1080 }, height: { ideal: 1440 } },
        audio: false,
      });
      streamRef.current = mediaStream;

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        await videoRef.current.play();
        setReady(true);
      }
    } catch {
      setError(
        "Tidak bisa mengakses kamera. Pastikan izin kamera sudah diberikan."
      );
    }
  }, [facingMode, stopCamera]);

  useEffect(() => {
    startCamera();
    return stopCamera;
  }, [startCamera, stopCamera]);

  const capture = useCallback(() => {
    setCountdown(3);
    let count = 3;
    const interval = setInterval(() => {
      count--;
      if (count === 0) {
        clearInterval(interval);
        setCountdown(null);

        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;

        const size = Math.min(video.videoWidth, video.videoHeight);
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d")!;

        const sx = (video.videoWidth - size) / 2;
        const sy = (video.videoHeight - size) / 2;

        if (facingMode === "user") {
          ctx.translate(size, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size);

        const base64 = canvas.toDataURL("image/jpeg", 0.9);
        setCapturedPhoto(base64);
        setStep(2);
        stopCamera();
      } else {
        setCountdown(count);
      }
    }, 1000);
  }, [facingMode, setCapturedPhoto, setStep, stopCamera]);

  const handleUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new window.Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const size = Math.min(img.width, img.height);
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d")!;
          const sx = (img.width - size) / 2;
          const sy = (img.height - size) / 2;
          ctx.drawImage(img, sx, sy, size, size, 0, 0, size, size);
          setCapturedPhoto(canvas.toDataURL("image/jpeg", 0.9));
          setStep(2);
          stopCamera();
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    },
    [setCapturedPhoto, setStep, stopCamera]
  );

  if (error) {
    return (
      <div className="flex flex-col items-center gap-6 py-12">
        <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 max-w-md">
          <p className="font-medium">{error}</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={startCamera}>Coba Lagi</Button>
          <label>
            <Button variant="outline" asChild>
              <span>Upload Foto</span>
            </Button>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
          </label>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden bg-black">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full object-cover"
          style={
            facingMode === "user" ? { transform: "scaleX(-1)" } : undefined
          }
        />
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="text-8xl font-bold text-white animate-pulse">
              {countdown}
            </span>
          </div>
        )}
        {!ready && !error && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-sm">Memuat kamera...</span>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex gap-3">
        <Button
          size="lg"
          className="rounded-full px-8 text-lg"
          onClick={capture}
          disabled={countdown !== null || !ready}
        >
          Foto!
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="rounded-full"
          onClick={() =>
            setFacingMode((m) => (m === "user" ? "environment" : "user"))
          }
        >
          Flip
        </Button>
        <label>
          <Button variant="outline" size="lg" className="rounded-full" asChild>
            <span>Upload</span>
          </Button>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>
    </div>
  );
}
