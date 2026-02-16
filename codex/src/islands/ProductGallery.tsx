import { useState } from 'preact/hooks';

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div class="space-y-4">
      <div class="overflow-hidden rounded-card border border-line bg-surface shadow-soft">
        <img src={images[selectedIndex]} alt={name} class="h-[26rem] w-full object-cover" />
      </div>

      <div class="grid grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            type="button"
            onClick={() => setSelectedIndex(index)}
            class={`overflow-hidden rounded-xl border transition ${
              selectedIndex === index ? 'border-accent ring-2 ring-accent/30' : 'border-line hover:border-accent/60'
            }`}
            aria-label={`View image ${index + 1} of ${name}`}
          >
            <img src={image} alt={`${name} thumbnail ${index + 1}`} class="h-24 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
