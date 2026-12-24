'use client';

import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Scissors } from 'lucide-react';
import { SITE, NAV_LINKS, CALL_URL, WHATSAPP_URL } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-gold/60 flex-shrink-0">
                <img
                  src="/images/logo.jpg"
                  alt="BT Designer Logo"
                  className="w-full h-full object-cover"
                  width={56}
                  height={56}
                />
              </div>
              <div>
                <p className="text-gold font-bold text-lg leading-tight">BT Designer</p>
                <p className="text-white/60 text-xs">Bablu Tailor · Estd. 1983</p>
              </div>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-5">{SITE.socialDescription}</p>
            <div className="flex items-center gap-2 text-gold/80 text-xs font-medium">
              <Scissors className="w-4 h-4" />
              <span>Sewing Creativity Since 1983</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link to={href} className="text-white/60 hover:text-gold text-sm transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm leading-relaxed">{SITE.address.full}</span>
              </li>
              <li>
                <a
                  href={CALL_URL}
                  className="flex items-center gap-3 text-white/60 hover:text-gold text-sm transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  +91 {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL('Hi! I saw your website and want to enquire about tailoring.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/60 hover:text-green-400 text-sm transition-colors duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} BT Designer & Bablu Tailor. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Best Tailor in Maihar · Premium Sherwani Stitching · Designer Coats Devi Ji Road
          </p>
        </div>
      </div>
    </footer>
  );
}
