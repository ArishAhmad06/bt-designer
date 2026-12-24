'use client';

import Hero from '@/components/Hero';

export default function HomePage() {
  return (
    <Hero
      showWhatsApp={true}
      showCall={true}
      showCollectionsLink={true}
      showLegacyBanner={true}
      isCollectionsPage={false}
    />
  );
}