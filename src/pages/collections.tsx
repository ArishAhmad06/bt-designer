import Hero from '@/components/Hero';
import { products } from '@/lib/products';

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