"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Primary image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-base-300 bg-base-200 flex items-center justify-center">
        <img
          src={images[active]}
          alt={name}
          className="h-full transition-opacity duration-300 margin-auto"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                active === i
                  ? "border-primary shadow-md"
                  : "border-base-300 opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${name} view ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
