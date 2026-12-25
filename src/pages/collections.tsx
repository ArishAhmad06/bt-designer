import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Scissors,
} from 'lucide-react';

import {
  getProducts,
  type Product,
} from '@/services/dataService';

import {
  ProductCard,
  ProductModal,
} from '@/components/ProductsGrid';

import ListingImage from '@/components/ListingImage';
import { useSpotlight } from '@/components/useSpotlight';

// Collection configuration
// "query" is the image search term, matched to each collection's title and description
const COLLECTIONS: {
  category: Product['category'];
  title: string;
  description: string;
  query: string;
}[] = [
  {
    category: 'blazer',
    title: 'Designer Blazers',
    description:
      'Discover sophisticated blazers crafted for timeless elegance and a perfect fit.',
    query: 'men tailored designer blazer',
  },
  {
    category: 'sherwani',
    title: 'Wedding Sherwanis',
    description:
      'Explore royal wedding sherwanis designed for your most special occasions.',
    query: 'men wedding sherwani embroidered',
  },
  {
    category: 'suit',
    title: 'Designer Suits',
    description:
      'Experience refined formalwear with elegant cuts and premium tailoring.',
    query: 'men tailored formal suit',
  },
  {
    category: 'indo-western',
    title: 'Indo-Western Wear',
    description:
      'Discover the perfect blend of traditional craftsmanship and modern style.',
    query: 'men indo western jacket kurta',
  },
];

export default function CollectionsPage() {
  // Products and UI states
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Selected category
  const [activeCategory, setActiveCategory] =
    useState<Product['category'] | null>(null);

  // URL query parameters
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProductId = searchParams.get('product');

  // Spotlight handler
  const { handleSpotlight } = useSpotlight();

  // Fetch products
  useEffect(() => {
    let isMounted = true;

    getProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Failed to load collections.'
          );
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Scroll to top when a category is opened or closed
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  // Derived data
  const availableCollections = COLLECTIONS.filter((collection) =>
    products.some(
      (product) => product.category === collection.category
    )
  );

  const selectedCollection = COLLECTIONS.find(
    (collection) => collection.category === activeCategory
  );

  const filteredProducts = activeCategory
    ? products.filter(
        (product) => product.category === activeCategory
      )
    : [];

  const selectedProduct = products.find(
    (product) => product.id === selectedProductId
  );

  const invalidProduct =
    Boolean(selectedProductId) &&
    !selectedProduct &&
    !loading;

  // Open selected product
  const handleProductSelect = (product: Product) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('product', product.id);
    setSearchParams(nextParams);
  };

  // Close product modal
  const handleModalClose = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('product');
    setSearchParams(nextParams);
  };

  // Back to all collections
  const handleBackToCollections = () => {
    setActiveCategory(null);
  };

  // Loading state
  if (loading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-background">
        <div className="text-center">
          <Scissors className="w-10 h-10 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted tracking-widest uppercase text-sm">
            Loading Collections...
          </p>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 border border-accent text-accent rounded-xl hover:bg-accent hover:text-background transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <main className="min-h-screen bg-background text-color">

      {/* Page Header: hidden when a category is selected */}
      {!activeCategory && (
        <section className="relative pt-28 pb-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />

          <div className="relative max-w-5xl mx-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-accent text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase mb-5"
            >
              BT Designer & Bablu Tailor
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6"
            >
              Our <span className="text-accent">Collections</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl mx-auto text-muted text-sm sm:text:base leading-relaxed"
            >
              Explore our exclusive collection of designer garments,
              where traditional craftsmanship meets contemporary
              elegance.
            </motion.p>

            <div className="w-24 h-[2px] bg-accent mx-auto mt-10" />
          </div>
        </section>
      )}

      {/* Collection Listing */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">

        {/* Invalid Product Message */}
        {invalidProduct && (
          <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-center">
            Product not found. Please select another design.
          </div>
        )}

        {/* All Categories */}
        {!activeCategory && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <p className="text-accent text-xs tracking-[0.25em] uppercase mb-3">
                  Explore Our Designs
                </p>

                <h2 className="text-2xl sm:text-4xl font-display font-bold">
                  Signature Categories
                </h2>
              </div>

              <p className="text-muted text-sm">
                {availableCollections.length} Exclusive Collections
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {availableCollections.map((collection, index) => {
                const categoryProducts = products.filter(
                  (product) =>
                    product.category === collection.category
                );

                const coverProduct = categoryProducts[0];

                return (
                  <motion.div
                    key={collection.category}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      setActiveCategory(collection.category)
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCategory(collection.category);
                      }
                    }}
                    onMouseMove={handleSpotlight}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="group relative text-left rounded-2xl overflow-hidden border border-accent/20 hover:border-accent transition-all duration-500 cursor-pointer"
                  >
                    {/* Spotlight overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(201,162,39,0.18), transparent 60%)' }}
                    />

                    <div className="relative aspect-[16/10] overflow-hidden bg-raised">
                      <ListingImage
                        query={collection.query}
                        alt={`${collection.title}: ${collection.description}`}
                        fallbackSrc={coverProduct?.image}
                        className="transition-transform duration-700 group-hover:scale-110"
                      />

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-surface/60 to-background" />

                      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                        <p className="text-accent text-xs tracking-[0.2em] uppercase mb-3">
                          {categoryProducts.length} Designs
                        </p>

                        <h3 className="text-2xl sm:text-3xl font-display font-bold mb-3">
                          {collection.title}
                        </h3>

                        <p className="text-muted text-sm leading-relaxed max-w-md mb-5">
                          {collection.description}
                        </p>

                        <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold">
                          Explore Collection
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}

        {/* Selected Category Products */}
        {activeCategory && selectedCollection && (
          <>
            <button
              type="button"
              onClick={handleBackToCollections}
              className="inline-flex items-center gap-2 text-accent font-semibold text-sm mb-6 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Collections
            </button>

            <div className="mb-6">
              <p className="text-accent text-xs tracking-[0.25em] uppercase mb-3">
                Explore Our Designs
              </p>

              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
                {selectedCollection.title}
              </h2>

              <p className="text-muted max-w-2xl leading-relaxed">
                {selectedCollection.description}
              </p>

              <div className="flex items-center gap-3 mt-6">
                <div className="w-12 h-[2px] bg-accent" />
                <span className="text-muted/50 text-xs uppercase tracking-widest">
                  {filteredProducts.length} Designs Available
                </span>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: (index % 3) * 0.08,
                    }}
                  >
                    <ProductCard
                      product={product}
                      onSelect={handleProductSelect}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border border-color rounded-2xl">
                <p className="text-muted">
                  No products available in this collection.
                </p>
              </div>
            )}
          </>
        )}
      </section>

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct || null}
        onClose={handleModalClose}
      />
    </main>
  );
}