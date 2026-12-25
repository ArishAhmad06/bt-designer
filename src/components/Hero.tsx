'use client';

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Star, Award, Scissors, ChevronRight } from 'lucide-react';
import { CALL_URL, WHATSAPP_URL } from '@/lib/constants';
import ProductsGrid from '@/components/ProductsGrid';
import HeroMarquee from '@/components/HeroMarquee';
import { useEffect, useState } from 'react';
import { getProducts } from '@/services/dataService';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const STATS = [
  { icon: Award, label: '40+ Years', sub: 'of Excellence' },
  { icon: Scissors, label: '50,000+', sub: 'Garments Crafted' },
  { icon: Star, label: '5★ Rated', sub: 'by Customers' },
  { icon: Phone, label: '24/7', sub: 'WhatsApp Support' },
];

export interface HeroProps {
  showWhatsApp?: boolean;
  showCall?: boolean;
  showCollectionsLink?: boolean;
  showLegacyBanner?: boolean;
  isCollectionsPage?: boolean;
}

export default function Hero({
  showWhatsApp = true,
  showCall = true,
  showCollectionsLink = true,
  showLegacyBanner = true,
  isCollectionsPage = false,
}: HeroProps) {
  const [marqueeImages, setMarqueeImages] = useState<string[]>([]);

  useEffect(() => {
    getProducts().then((products) => {
      const images = products.map((p) => p.image).slice(0, 8);
      setMarqueeImages(images);
    });
  }, []);

  return (
    <main className="overflow-hidden">
      {/* Hero Marquee - absolute background layer */}
      <HeroMarquee images={marqueeImages} />

      {/* Hero background pattern overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5"
           style={{ backgroundImage: "url('/images/logo.jpg')", backgroundSize: '400px', backgroundRepeat: 'repeat' }} />

      {/* Gradient overlay behind hero content */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-b from-background via-raised to-background" />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-raised/60 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center leading-tight">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/40 bg-accent/10 text-accent text-xs font-semibold tracking-widest uppercase mb-6"
          >
            <Scissors className="w-3 h-3" />
            Established 1983 · Maihar, MP
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6 text-color"
          >
            <span className="text-color">40+ Years of</span>
            <br />
            <span className="text-accent font-bold">
              Bespoke Craftsmanship
            </span>
            <br />
            <span className="text-color">in Maihar</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Premium tailoring, embroidered blazers, wedding sherwanis & custom designer suits.
            Trusted by thousands of families across Madhya Pradesh since 1983.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14"
          >
            {showWhatsApp && (
              <a
                id="hero-whatsapp-cta"
                href={WHATSAPP_URL('Hi! I want to place a custom order. Please share details.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-green-600 hover:bg-green-500 text-white font-bold text-base shadow-xl shadow-green-900/40 hover:shadow-green-700/50 transition-all duration-300 hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Chat
              </a>
            )}
            {showCall && (
              <a
                id="hero-call-cta"
                href={CALL_URL}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-accent hover:bg-accent/80 text-color font-bold text-base shadow-xl shadow-accent/30 hover:shadow-accent/50 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Now: 9009771466
              </a>
            )}
            {showCollectionsLink && (
              <Link
                to="/collections"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-color/25 hover:border-accent/60 text-muted hover:text-accent font-semibold text-base transition-all duration-300"
              >
                View Collections <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section - consistent across all pages */}
      <section className="relative py-16 border-y border-accent/15 bg-gradient-to-r from-surface via-background to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ icon: Icon, label, sub }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-accent font-bold text-2xl leading-tight">{label}</p>
                <p className="text-muted text-sm">{sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products or Legacy Banner - page-specific */}
      {isCollectionsPage ? (
        <ProductsGrid />
      ) : showLegacyBanner && (
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-background" />
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('/images/logo.jpg')", backgroundSize: '300px', backgroundRepeat: 'repeat' }} />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Scissors className="w-12 h-12 text-accent mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl sm:text-5xl font-bold text-color mb-6">
                The Best Tailor in Maihar —
                <span className="text-accent">Since 1983</span>
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                Located on Devi Ji Road, Maihar, our atelier has dressed grooms, professionals and
                dignitaries for over four decades. We combine traditional Indian craftsmanship with
                modern precision to deliver garments that fit perfectly and last a lifetime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/order"
                  className="px-8 py-4 rounded-full bg-accent hover:bg-accent/80 text-color font-bold text-base shadow-xl shadow-accent/30 transition-all duration-300 hover:scale-105"
                >
                  Place Custom Order
                </Link>
                <Link
                  to="/collections"
                  className="px-8 py-4 rounded-full border border-color/25 hover:border-accent/60 text-muted hover:text-accent font-semibold text-base transition-all duration-300"
                >
                  Visit Our Shop
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Floating CTA bar (mobile) - consistent across all pages */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-background/90 backdrop-blur-md border-t border-accent/20 flex">
        <a
          href={CALL_URL}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-color bg-accent font-bold text-sm"
        >
          <Phone className="w-4 h-4" /> Call Now
        </a>
        <a
          href={WHATSAPP_URL('Hi! I want to enquire about your tailoring services.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-white bg-green-600 font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </main>
  );
}