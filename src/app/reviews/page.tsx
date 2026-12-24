'use client';

import Hero from '@/components/Hero';

export default function ReviewsPage() {
  return (
    <Hero
      showWhatsApp={true}
      showCall={true}
      showCollectionsLink={false}
      showLegacyBanner={true}
      isCollectionsPage={false}
    />
  );
}