import { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Scissors,
  ChevronRight,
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
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();

  const activeCategory = searchParams.get('category') as Product['category'] | null;
  const selectedProductId = searchParams.get('product');

  const { handleSpotlight } = useSpotlight();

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
          setError(err instanceof Error ? err.message : 'Failed to load collections.');
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  const availableCollections = COLLECTIONS.filter((collection) =>
    products.some((product) => product.category === collection.category)
  );

  const selectedCollection = COLLECTIONS.find(
    (collection) => collection.category === activeCategory
  );

  const filteredProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : [];

  const selectedProduct = products.find((product) => product.id === selectedProductId);
  const invalidProduct = Boolean(selectedProductId) && !selectedProduct && !loading;

  const handleProductSelect = (product: Product) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('product', product.id);
    setSearchParams(nextParams);
  };

  const handleModalClose = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('product');
    setSearchParams(nextParams);
  };

  const handleBackAction = () => {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      navigate('/collections');
    }
  };

  const handleCategorySelect = (category: Product['category']) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('category', category);
    setSearchParams(nextParams);
  };

  if (loading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-background">
        <div className="text-center">
          <Scissors className="w-10 h-10 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted tracking-widest uppercase text-sm">Loading Collections...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-background px-4">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-3 border border-accent text-accent rounded-xl hover:bg-accent hover:text-background transition-colors">
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <main className="min-h-screen bg-background text-color">
      {/* Category view navigation (Breadcrumbs & Back) */}
      {activeCategory && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-32">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted mb-6">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/collections" className="hover:text-accent transition-colors">Collections</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-accent font-semibold">{selectedCollection?.title}</span>
          </nav>

          {/* Back Button Row */}
          <div className="mb-10">
            <button
              onClick={handleBackAction}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border text-accent font-semibold text-sm hover:bg-raised transition-all focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
        </div>
      )}

      {/* Main Collections View */}
      {!activeCategory && (
        <section className="relative pt-28 pb-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-surface to-background" />
          <div className="relative max-w-5xl mx-auto text-center">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-accent text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase mb-5">
              BT Designer & Bablu Tailor
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold mb-6">
              Our <span className="text-accent">Collections</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto text-muted text-sm sm:text-base leading-relaxed">
              Explore our exclusive collection of designer garments, where traditional craftsmanship meets contemporary elegance.
            </motion.p>
            <div className="w-24 h-[2px] bg-accent mx-auto mt-10" />
          </div>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        {invalidProduct && (
          <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-center">
            Product not found. Please select another design.
          </div>
        )}

        {/* All Categories Grid */}
        {!activeCategory && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
              <div>
                <p className="text-accent text-xs tracking-[0.25em] uppercase mb-3">Explore Our Designs</p>
                <h2 className="text-2xl sm:text-4xl font-display font-bold">Signature Categories</h2>
              </div>
              <p className="text-muted text-sm">{availableCollections.length} Exclusive Collections</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {availableCollections.map((collection, index) => {
                const categoryProducts = products.filter(p => p.category === collection.category);
                const coverProduct = categoryProducts[0];
                return (
                  <motion.div
                    key={collection.category}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleCategorySelect(collection.category)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCategorySelect(collection.category); } }}
                    onMouseMove={handleSpotlight}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative text-left rounded-3xl overflow-hidden border border-border bg-surface hover:border-accent transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-raised">
                      <ListingImage
                        query={collection.query}
                        alt={collection.title}
                        fallbackSrc={coverProduct?.image}
                        className="transition-transform duration-700 group-hover:scale-110"
                      />
                      {/* Styled Placeholder for missing images handled by ListingImage or logic */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-10 transition-opacity bg-accent" />
                    </div>

                    <div className="p-6 md:p-8">
                      <p className="text-accent text-xs tracking-[0.2em] uppercase mb-3 font-semibold">
                        {categoryProducts.length} Designs
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-display font-bold mb-3 group-hover:text-accent transition-colors">
                        {collection.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed max-w-md mb-6">
                        {collection.description}
                      </p>
                      <div className="inline-flex items-center gap-2 text-accent text-sm font-bold group-hover:gap-3 transition-all">
                        Explore Collection
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}

        {/* Selected Category View */}
        {activeCategory && selectedCollection && (
          <div className="mt-6">
            <div className="mb-12">
              <p className="text-accent text-xs tracking-[0.25em] uppercase mb-3 font-semibold">Collection</p>
              <h2 className="text-3xl sm:text-5xl font-display font-bold mb-4">{selectedCollection.title}</h2>
              <p className="text-muted max-w-2xl leading-relaxed text-sm sm:text-base">{selectedCollection.description}</p>
              <div className="flex items-center gap-3 mt-8">
                <div className="w-12 h-[2px] bg-accent" />
                <span className="text-muted/60 text-xs uppercase tracking-[0.2em] font-medium">
                  {filteredProducts.length} Bespoke Designs
                </span>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                    className="h-full"
                  >
                    <ProductCard
                      product={product}
                      onSelect={handleProductSelect}
                      view="category"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-24 text-center border border-dashed border-border rounded-3xl bg-surface/50">
                <p className="text-muted font-display italic">No products available in this collection yet.</p>
              </div>
            )}
          </div>
        )}
      </section>

      <ProductModal product={selectedProduct || null} onClose={handleModalClose} />
    </main>
  );
}
