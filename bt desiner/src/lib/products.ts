export interface Product {
  id: string;
  name: string;
  category: 'blazer' | 'sherwani' | 'suit';
  description: string;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 'blazer-maroon',
    name: 'Royal Maroon Embroidered Blazer',
    category: 'blazer',
    description:
      'Tuxedo-style wine blazer with premium golden leaf & branch embroidery on the right shoulder/sleeve and a circular crane–moon motif on the bottom left.',
    image: '/images/blazer-maroon.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'blazer-navy',
    name: 'Navy Shawl Lapel Embroidered Blazer',
    category: 'blazer',
    description:
      'Shawl lapel navy suit featuring identical premium gold branch embroidery and crane artwork for a regal wedding-ready look.',
    image: '/images/blazer-navy.jpg',
    badge: 'New Arrival',
  },
  {
    id: 'sherwani-cream',
    name: 'Heritage Cream Wedding Sherwani',
    category: 'sherwani',
    description:
      'Full-length traditional wedding Sherwani (D.NO. RG.FA-5) with intricate all-over silver thread embroidery and a center-back mandala design.',
    image: '/images/sherwani-cream.jpg',
    badge: 'Signature Piece',
  },
  {
    id: 'blazer-black',
    name: 'Jet Black Tuxedo Blazer',
    category: 'blazer',
    description:
      'Classic black tuxedo blazer adorned with matching luxury gold branch and crane motif embroidery — timeless sophistication.',
    image: '/images/blazer-black.jpg',
  },
  {
    id: 'blazer-purple',
    name: 'Deep Burgundy Floral Embroidered Blazer',
    category: 'blazer',
    description:
      'All-over white thread floral and bird embroidery on a deep burgundy body with a contrasting solid maroon shawl collar.',
    image: '/images/blazer-purple.jpg',
    badge: 'Limited Edition',
  },
];
