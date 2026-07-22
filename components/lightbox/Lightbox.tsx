"use client";

import { useEffect } from "react";

interface LightboxProps {
  open: boolean;
  src: string;
  type: "image" | "video";
  onClose: () => void;
}

export default function Lightbox({
  open,
  src,
  type,
  onClose,
}: LightboxProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] max-w-[90vw]"
        onClick={(e) => e.stopPropagation()}
      >
        {type === "image" ? (
          <img
            src={src}
            alt="Preview"
            className="max-h-[90vh] rounded-2xl"
          />
        ) : (
          <video
            src={src}
            controls
            autoPlay
            className="max-h-[90vh] rounded-2xl"
          />
        )}
      </div>
    </div>
  );
}