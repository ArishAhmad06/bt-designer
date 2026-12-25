'use client';

import { useMemo } from 'react';

interface HeroMarqueeProps {
  images: string[];
}

// Fallback images from product list when images are empty
const FALLBACK_IMAGES = [
  '/images/blazer-black.jpg',
  '/images/blazer-maroon.jpg',
  '/images/blazer-navy.jpg',
  '/images/blazer-purple.jpg',
  '/images/sherwani-cream.jpg',
  '/images/logo.jpg',
];

export default function HeroMarquee({ images }: HeroMarqueeProps) {
  // Use fallback images if images array is empty
  const activeImages = useMemo(() => {
    return images.length > 0 ? images : FALLBACK_IMAGES;
  }, [images]);

  // Ensure at least 8 images by repeating the list
  const processedImages = useMemo(() => {
    const required = Math.max(8, activeImages.length);
    const expanded = [];
    while (expanded.length < required) {
      expanded.push(...activeImages);
    }
    return expanded.slice(0, required);
  }, [activeImages]);

  // Duplicate the list for seamless looping
  const trackImages = [...processedImages, ...processedImages];

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Row 1: scrolls right to left */}
      <div className="absolute inset-0 flex marquee-row-left animation-pause-on-hover">
        {trackImages.map((src, i) => (
          <img
            key={`row1-${i}`}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-64 md:h-[260px] object-cover flex-none mx-2 opacity-40"
          />
        ))}
      </div>

      {/* Row 2: scrolls left to right */}
      <div className="absolute inset-0 flex marquee-row-right animation-pause-on-hover">
        {trackImages.map((src, i) => (
          <img
            key={`row2-${i}`}
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-48 md:h-[180px] sm:h-[260px] object-cover flex-none mx-2 opacity-40"
          />
        ))}
      </div>
    </div>
  );
}