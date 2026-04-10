"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type ImageGalleryProps = {
  images: string[];
};

export function ImageGallery({ images }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeSrc = useMemo(() => {
    if (activeIndex === null) {
      return null;
    }
    return images[activeIndex] ?? null;
  }, [activeIndex, images]);

  return (
    <>
      <div className="mt-8 max-h-[48rem] overflow-y-auto pr-1">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left transition hover:shadow-md"
              aria-label={`Open gallery image ${index + 1}`}
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={300}
                height={300}
                className="h-36 w-full object-cover md:h-40"
              />
            </button>
          ))}
        </div>
      </div>

      {activeSrc ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 z-10 rounded-md bg-black/70 px-3 py-1 text-sm font-semibold text-white hover:bg-black"
            >
              Close
            </button>
            <div className="overflow-hidden rounded-xl bg-black">
              <Image
                src={activeSrc}
                alt={`Full gallery image ${(activeIndex ?? 0) + 1}`}
                width={1200}
                height={1200}
                className="max-h-[85vh] w-full object-contain"
                priority
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
