'use client';

import Hero from '@/components/Hero';

export default function CollectionsPage() {
  return (
    <Hero
      showWhatsApp={true}
      showCall={true}
      showCollectionsLink={false}
      showLegacyBanner={true}
      isCollectionsPage={true}
    />
  );
}