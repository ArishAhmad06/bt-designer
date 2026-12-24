'use client';

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Star, Award, Scissors, ChevronRight } from 'lucide-react';
import { CALL_URL, WHATSAPP_URL } from '@/lib/constants';
import { products } from '@/lib/products';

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
  const isOrderPage = !isCollectionsPage;

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A017' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2V6h4V4H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 text-gold text-xs font-semibold tracking-widest uppercase mb-6"
          >
            <Scissors className="w-3 h-3" />
            Established 1983 · Maihar, MP
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight mb-6"
          >
            <span className="text-white">40+ Years of</span>
            <br />
            <span className="bg-gradient-to-r from-gold via-amber-400 to-gold bg-clip-text text-transparent">
              Bespoke Craftsmanship
            </span>
            <br />
            <span className="text-white">in Maihar</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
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
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gold hover:bg-amber-400 text-black font-bold text-base shadow-xl shadow-gold/30 hover:shadow-gold/50 transition-all duration-300 hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Now: 9009771466
              </a>
            )}
            {showCollectionsLink && (
              <Link
                to="/collections"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/25 hover:border-gold/60 text-white/80 hover:text-gold font-semibold text-base transition-all duration-300"
              >
                View Collections <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section - consistent across all pages */}
      <section className="relative py-16 border-y border-gold/15 bg-gradient-to-r from-zinc-950 via-black to-zinc-950">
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
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <p className="text-gold font-extrabold text-2xl leading-tight">{label}</p>
                <p className="text-white/50 text-sm">{sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products or Legacy Banner - page-specific */}
      {isCollectionsPage ? (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Our Collections</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Signature Garments</h2>
            <p className="text-white/55 text-base max-w-xl mx-auto">
              Each piece is hand-tailored with decades of expertise — from embroidered blazers to royal wedding sherwanis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Products would be passed in or fetched here */}
            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-zinc-900 rounded-xl p-4 hover:border-gold/30 transition-colors"
              >
                <h3 className="text-gold text-lg font-medium mb-2">{product.name}</h3>
                <p className="text-white/60 text-sm">{product.description}</p>
                <span className="text-gold font-semibold badge">{product.badge || 'Price on request'}</span>
              </div>
            ))}
          </div>
        </section>
      ) : showLegacyBanner && (
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-950/40 via-black to-black" />
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url('/images/logo.jpg')", backgroundSize: '300px', backgroundRepeat: 'repeat' }} />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Scissors className="w-12 h-12 text-gold mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">
                The Best Tailor in Maihar —
                <span className="text-gold">Since 1983</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                Located on Devi Ji Road, Maihar, our atelier has dressed grooms, professionals and
                dignitaries for over four decades. We combine traditional Indian craftsmanship with
                modern precision to deliver garments that fit perfectly and last a lifetime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/order"
                  className="px-8 py-4 rounded-full bg-gold hover:bg-amber-400 text-black font-bold text-base shadow-xl shadow-gold/30 transition-all duration-300 hover:scale-105"
                >
                  Place Custom Order
                </Link>
                <Link
                  to="/collections"
                  className="px-8 py-4 rounded-full border border-white/25 hover:border-gold/60 text-white hover:text-gold font-semibold text-base transition-all duration-300"
                >
                  Visit Our Shop
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Floating CTA bar (mobile) - consistent across all pages */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-black/90 backdrop-blur-md border-t border-gold/20 flex">
        <a
          href={CALL_URL}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-black bg-gold font-bold text-sm"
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