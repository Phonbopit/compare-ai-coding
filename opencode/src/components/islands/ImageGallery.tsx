import { useState } from 'preact/hooks';

interface Props {
  images: string[];
  productAlt: string;
}

export default function ImageGallery({ images, productAlt }: Props) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div class="space-y-4">
      <div class="aspect-square bg-slate-100 rounded-2xl overflow-hidden">
        <img
          src={images[selectedIndex]}
          alt={`${productAlt} - Image ${selectedIndex + 1}`}
          class="w-full h-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div class="flex gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              class={`
                relative w-20 h-20 rounded-lg overflow-hidden
                ring-2 transition-all
                ${idx === selectedIndex 
                  ? 'ring-primary-600 ring-offset-2' 
                  : 'ring-transparent hover:ring-slate-300'
                }
              `}
            >
              <img
                src={img}
                alt={`${productAlt} thumbnail ${idx + 1}`}
                class="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
