import Hero from '@/components/Hero';

export default function CollectionsPage() {
  return (
    <Hero
      showWhatsApp={true}
      showCall={true}
      showCollectionsLink={true}
      showLegacyBanner={false}
      isCollectionsPage={true}
    />
  );
}