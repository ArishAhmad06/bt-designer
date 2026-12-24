'use client';

import Hero from '@/components/Hero';

export default function OrderPage() {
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