import { useEffect, useState } from 'react';
import {
  findListingImage,
  type ListingImageResult,
} from '@/services/imageService';

interface ListingImageProps {
  query: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
}

export default function ListingImage({
  query,
  alt,
  fallbackSrc,
  className = '',
}: ListingImageProps) {
  const [photo, setPhoto] = useState<ListingImageResult | null>(null);

  useEffect(() => {
    let active = true;

    findListingImage(query).then((result) => {
      if (active) setPhoto(result);
    });

    return () => {
      active = false;
    };
  }, [query]);

  const src = photo?.url ?? fallbackSrc;

  if (!src) {
    return <div className="absolute inset-0 bg-raised" />;
  }

  const image = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`absolute inset-0 w-full h-full object-cover ${className}`}
    />
  );

  // No Unsplash photo: show the fallback image without a link
  if (!photo) return image;

  return (
    <>
      <a
        href={photo.photoPageUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`View photo on Unsplash by ${photo.photographer}`}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-0 block"
      >
        {image}
      </a>

      <a
        href={photo.photographerUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="absolute top-3 right-3 z-10 rounded-md bg-background/50 px-2 py-1 text-[10px] text-color/80 hover:text-accent transition-colors"
      >
        Photo: {photo.photographer} / Unsplash
      </a>
    </>
  );
}