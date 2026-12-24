import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, X, ChevronRight, Scissors } from 'lucide-react';
import { getProducts, Product } from '@/services/dataService';
import { WHATSAPP_URL } from '@/lib/constants';

export function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  return (
    <div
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
      className="group bg-zinc-900 rounded-2xl overflow-hidden border border-gold/15 hover:border-gold/50 transition-all duration-300 cursor-pointer flex flex-col text-left focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-black">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gold text-black text-xs font-bold tracking-wide uppercase shadow-lg">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-gold text-xl font-bold mb-2 group-hover:text-amber-300 transition-colors">
            {product.name}
          </h3>
          <p className="text-white/60 text-sm line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>
        <div className="flex items-center text-gold text-sm font-semibold gap-1 pt-2 border-t border-white/10">
          <span>View Details & Enquire</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-zinc-950 border border-gold/30 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-name"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-gold hover:text-black transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-black border border-white/10">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              {product.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gold text-black text-xs font-bold tracking-wide uppercase">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider mb-3">
                  <Scissors className="w-3 h-3" /> Bespoke {product.category}
                </div>
                <h2 id="modal-product-name" className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {product.name}
                </h2>
                <p className="text-white/70 text-base leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="bg-zinc-900 rounded-2xl p-4 border border-white/10 mb-6 space-y-2">
                  <p className="text-gold text-xs font-semibold uppercase tracking-wider">Customization & Fitting</p>
                  <ul className="text-white/60 text-sm space-y-1 list-disc list-inside">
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
    setSearchParams({ product: p.id });
  };

  const handleClose = () => {
    searchParams.delete('product');
    setSearchParams(searchParams);
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-white/60">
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
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Our Collections</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Signature Garments</h2>
          <p className="text-white/55 text-base max-w-xl mx-auto">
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
