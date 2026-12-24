
export type ProductCategory =
  | 'blazer'
  | 'sherwani'
  | 'suit'
  | 'indo-western';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  badge?: string;
}

// External reference images for the client demo.
// Images may be reused across listings.
const images = {
  blazer: [
    'https://www.ccvmode.com/125711-product_zoom_default/veste-homme-bleu.jpg',
    'https://www.ahlsellworkwear.se/external-assets/JPEGlarge800_800/66/05/ProductImage30526605.jpg',
    'https://reubenfscarf.net.au/cdn/shop/files/2239-7_f32547f0-7c6d-4797-90ff-fa262dc04f30.jpg?v=1753324366',
    'https://img.tkmaxx.com/medias/29125014-large-wl-01.jpg',
  ],
  sherwani: [
    'https://celebrations.com.bd/_next/image?q=75&url=https%3A%2F%2Fcelebrations.com.bd%2Fuploads%2Fimages%2Feaed9d84-4718-401d-a2bf-f15b8e764057.jpg&w=3840',
    'https://i.etsystatic.com/44106126/r/il/c57154/5227165768/il_1140xN.5227165768_fnja.jpg',
    'https://steellifestyle.in/cdn/shop/collections/Layer_1_7.png?v=1735037608',
    'https://resources.indianclothstore.com/productimages/220215072022-Off-White-Silk-Indo-Western-Suit.jpg',
  ],
  suit: [
    'https://www.ccvmode.com/125711-product_zoom_default/veste-homme-bleu.jpg',
    'https://reubenfscarf.net.au/cdn/shop/files/2239-7_f32547f0-7c6d-4797-90ff-fa262dc04f30.jpg?v=1753324366',
    'https://img.tkmaxx.com/medias/29125014-large-wl-01.jpg',
    'https://www.ahlsellworkwear.se/external-assets/JPEGlarge800_800/66/05/ProductImage30526605.jpg',
  ],
  'indo-western': [
    'https://ibuyfromindia.com/wp-content/uploads/2022/12/men-indo-western-dress-RKL-IW-4923-158623.jpg',
    'https://www.nihalfashions.com/media/amasty/webp/catalog/product/cache/caa15edf98145413286703527de7b8dd/n/a/navy-blue-art-silk-indo-western-nmk-7112.webp',
    'https://steellifestyle.in/cdn/shop/collections/Layer_1_7.png?v=1735037608',
    'https://resources.indianclothstore.com/productimages/220215072022-Off-White-Silk-Indo-Western-Suit.jpg',
  ],
};

const descriptions: Record<ProductCategory, string> = {
  blazer:
    'A designer blazer style featuring a refined silhouette and distinctive detailing. An inspiration for weddings, celebrations and special occasions.',
  sherwani:
    'A traditional wedding sherwani inspiration featuring an elegant silhouette and decorative detailing for special celebrations.',
  suit:
    'A sophisticated formal suit design inspiration with a clean silhouette, classic styling and timeless appeal.',
  'indo-western':
    'A contemporary Indo-Western outfit combining traditional design elements with modern styling for festive occasions.',
};

// Your original five products are preserved.
const originalProducts: Product[] = [
  {
    id: 'blazer-maroon',
    name: 'Royal Maroon Embroidered Blazer',
    category: 'blazer',
    description:
      'Tuxedo-style wine blazer with premium golden leaf & branch embroidery on the right shoulder/sleeve and a circular crane–moon motif on the bottom left.',
    image: images.blazer[0],
    badge: 'Bestseller',
  },
  {
    id: 'blazer-navy',
    name: 'Navy Shawl Lapel Embroidered Blazer',
    category: 'blazer',
    description:
      'Shawl lapel navy suit featuring premium gold branch embroidery and crane artwork for a regal wedding-ready look.',
    image: images.blazer[2],
    badge: 'New Arrival',
  },
  {
    id: 'sherwani-cream',
    name: 'Heritage Cream Wedding Sherwani',
    category: 'sherwani',
    description:
      'Full-length traditional wedding Sherwani with intricate threadwork and a heritage-inspired design.',
    image: images.sherwani[0],
    badge: 'Signature Piece',
  },
  {
    id: 'blazer-black',
    name: 'Jet Black Tuxedo Blazer',
    category: 'blazer',
    description:
      'Classic black tuxedo blazer with a refined formal appearance and timeless styling.',
    image: images.blazer[1],
  },
  {
    id: 'blazer-purple',
    name: 'Deep Burgundy Floral Embroidered Blazer',
    category: 'blazer',
    description:
      'Deep burgundy blazer inspiration featuring floral detailing and a contrasting shawl collar.',
    image: images.blazer[3],
    badge: 'Limited Edition',
  },
];

const additionalProducts: {
  category: ProductCategory;
  names: string[];
}[] = [
  {
    category: 'blazer',
    names: [
      'Royal Navy Velvet Blazer',
      'Classic Charcoal Formal Blazer',
      'Emerald Green Designer Blazer',
      'Midnight Blue Party Blazer',
      'Ivory Wedding Blazer',
      'Wine Red Luxury Blazer',
      'Golden Beige Occasion Blazer',
      'Black Double-Breasted Blazer',
      'Royal Blue Textured Blazer',
      'Silver Grey Contemporary Blazer',
      'Burgundy Partywear Blazer',
    ],
  },
  {
    category: 'sherwani',
    names: [
      'Royal Ivory Embroidered Sherwani',
      'Regal Maroon Wedding Sherwani',
      'Champagne Gold Groom Sherwani',
      'Classic Black Wedding Sherwani',
      'Antique Gold Heritage Sherwani',
      'Pastel Pink Designer Sherwani',
      'Royal Blue Embroidered Sherwani',
      'Olive Green Traditional Sherwani',
      'Pearl White Groom Sherwani',
      'Wine Velvet Wedding Sherwani',
      'Rose Gold Celebration Sherwani',
      'Beige Floral Embroidered Sherwani',
      'Midnight Blue Royal Sherwani',
      'Silver Grey Wedding Sherwani',
    ],
  },
  {
    category: 'suit',
    names: [
      'Classic Black Three-Piece Suit',
      'Royal Navy Formal Suit',
      'Charcoal Grey Business Suit',
      'Elegant Beige Wedding Suit',
      'Midnight Blue Tuxedo Suit',
      'Light Grey Slim-Fit Suit',
      'Burgundy Occasion Suit',
      'Double-Breasted Black Suit',
      'Royal Blue Party Suit',
      'Classic Brown Formal Suit',
      'Ivory Wedding Three-Piece Suit',
      'Olive Green Contemporary Suit',
      'Pinstripe Executive Suit',
      'Textured Navy Designer Suit',
      'Premium Charcoal Wedding Suit',
    ],
  },
  {
    category: 'indo-western',
    names: [
      'Royal Black Indo-Western Set',
      'Emerald Green Embroidered Indo-Western',
      'Navy Blue Designer Indo-Western',
      'Ivory Silk Indo-Western Suit',
      'Maroon Royal Fusion Outfit',
      'Champagne Gold Indo-Western',
      'Contemporary Asymmetric Jacket Set',
      'Classic Jodhpuri Fusion Outfit',
      'Midnight Blue Reception Outfit',
      'Beige Embroidered Indo-Western',
      'Wine Red Designer Fusion Set',
      'Pastel Pink Indo-Western Outfit',
      'Royal Brocade Jacket Ensemble',
      'Black Bandhgala Fusion Set',
      'Olive Green Celebration Outfit',
    ],
  },
];

const generatedProducts: Product[] = additionalProducts.flatMap(
  ({ category, names }) =>
    names.map((name, index) => ({
      id: `${category}-${index + 1}`,
      name,
      category,
      description: descriptions[category],
      image: images[category][index % images[category].length],
    }))
);

export const products: Product[] = [
  ...originalProducts,
  ...generatedProducts,
];
