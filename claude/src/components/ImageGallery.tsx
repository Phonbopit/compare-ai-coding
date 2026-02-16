import { useState } from "preact/hooks";

interface Props {
  images: string[];
  alt: string;
}

export default function ImageGallery({ images, alt }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div class="flex flex-col gap-3">
      <div class="aspect-square overflow-hidden rounded-(--radius-card) bg-gray-100">
        <img
          src={images[activeIndex]}
          alt={alt}
          class="h-full w-full object-cover"
        />
      </div>
      <div class="grid grid-cols-4 gap-2">
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActiveIndex(i)}
            class={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
              i === activeIndex
                ? "border-brand-500 opacity-100"
                : "border-transparent opacity-60 hover:opacity-80"
            }`}
          >
            <img
              src={src}
              alt={`${alt} thumbnail ${i + 1}`}
              class="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
