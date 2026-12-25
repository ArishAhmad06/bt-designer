import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, X, ChevronRight, Scissors } from 'lucide-react';
import { getProducts, Product } from '@/services/dataService';
import { WHATSAPP_URL } from '@/lib/constants';
import { useSpotlight } from './useSpotlight';

export function ProductCard({
  product,
  onSelect,
  view = 'grid'
}: {
  product: Product;
  onSelect: (p: Product) => void;
  view?: 'grid' | 'category';
}) {
  const { handleSpotlight } = useSpotlight();
  const isCategoryView = view === 'category';

  return (
    <motion.div
      onClick={() => onSelect(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
      onMouseMove={handleSpotlight}
      className="group relative bg-surface rounded-2xl overflow-hidden border border-accent/10 hover:border-accent transition-all duration-300 cursor-pointer flex flex-col text-left h-full focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
    >
      {/* Spotlight overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(201,162,39,0.18), transparent 60%)' }}
      />

      <div className="relative aspect-[3/4] overflow-hidden bg-raised">
        <img
          src={product.image || '/images/placeholder.jpg'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/images/placeholder.jpg';
            target.className = 'w-full h-full object-cover opacity-50 grayscale';
          }}
        />

        {/* Placeholder text if image fails */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4 text-center">
           <span className="text-muted/40 font-display text-sm italic group-hover:text-accent/40 transition-colors">
             {product.name}
           </span>
        </div>

        {product.badge && (
          <span className={`absolute top-2 left-2 rounded-full bg-accent/90 backdrop-blur-sm text-white font-bold tracking-wide uppercase shadow-md ${isCategoryView ? 'text-[9px] px-2 py-0.5 border border-white/20 bg-transparent text-accent' : 'text-xs px-3 py-1 bg-accent text-background'}`}>
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-6 lg:p-8 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className={`text-accent font-display font-bold mb-2 group-hover:text-accent-text transition-colors line-clamp-2 ${isCategoryView ? 'text-sm min-h-[2.5rem]' : 'text-base sm:text-lg'}`}>
            {product.name}
          </h3>

          {/* Hide description and price/meta in category view on mobile */}
          <div className={isCategoryView ? 'hidden sm:block' : 'block'}>
            <p className="text-muted text-sm line-clamp-2 leading-relaxed mb-4">
              {product.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between text-accent text-sm font-bold pt-3 border-t border-border mt-auto">
          <span className={isCategoryView ? 'hidden sm:inline' : 'inline'}>View Details</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement?.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement?.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappMessage = `Hi BT Designer! I am interested in custom tailoring for the following garment:\n\nGarment: ${product.name}\nDescription: ${product.description}\n\nPlease share details and consultation process.`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-surface border border-accent rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-name"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-raised/60 border border-color text-color flex items-center justify-center hover:bg-accent hover:text-background transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-raised border border-color">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-background text-xs font-bold tracking-wide uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider mb-3">
                  <Scissors className="w-3 h-3" /> Bespoke {product.category}
                </div>
                <h2 id="modal-product-name" className="text-2xl sm:text-3xl font-display font-bold text-color mb-4">
                  {product.name}
                </h2>
                <p className="text-muted text-base leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="bg-raised rounded-2xl p-4 border border-color mb-6 space-y-2">
                  <p className="text-accent text-xs font-semibold uppercase tracking-wider">Customization & Fitting</p>
                  <ul className="text-color/60 text-sm space-y-1 list-disc list-inside">
                    <li>Custom measurements by master tailor</li>
                    <li>Choice of fabrics, inner lining & buttons</li>
                    <li>Complimentary alterations for perfect fit</li>
                  </ul>
                </div>
              </div>

              <a
                href={WHATSAPP_URL(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-base shadow-xl shadow-green-900/40 transition-all duration-300 hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsGrid({ showHeader = true }: { showHeader?: boolean }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedProductId = searchParams.get('product');

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load products');
        setLoading(false);
      });
  }, []);

  const selectedProduct = products.find((p) => p.id === selectedProductId);
  const invalidId = selectedProductId && !selectedProduct && !loading;

  const handleSelect = (p: Product) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('product', p.id);
    setSearchParams(nextParams);
  };

  const handleClose = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('product');
    setSearchParams(nextParams);
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-color/60">
        <p>Loading signature garments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-24 text-center text-red-400">
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Our Collections</p>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-color mb-4">Signature Garments</h2>
          <p className="text-muted text-base max-w-xl mx-auto">
            Each piece is hand-tailored with decades of expertise — from embroidered blazers to royal wedding sherwanis.
          </p>
        </motion.div>
      )}

      {invalidId && (
        <div className="mb-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-center max-w-md mx-auto">
          <p>Product not found. Please select a garment from the collection below.</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onSelect={handleSelect} />
        ))}
      </div>

      <ProductModal product={selectedProduct || null} onClose={handleClose} />
    </section>
  );
}
