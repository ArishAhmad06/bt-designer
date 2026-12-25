import { motion } from 'framer-motion';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { SITE, CALL_URL, WHATSAPP_URL } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function ContactPage() {
  return (
    <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="text-center mb-16"
      >
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Visit Our Atelier</p>
        <h1 className="text-4xl sm:text-6xl font-display font-bold text-color mb-6">Contact Us</h1>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Experience the art of bespoke tailoring in person. Visit our shop in Maihar or reach out to us digitally.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="space-y-8"
        >
          <div className="bg-surface border border-accent/15 rounded-3xl p-8">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-color mb-2">Our Location</h3>
                <p className="text-muted leading-relaxed">{SITE.address.full}</p>
              </div>
            </div>

            <div className="flex items-start gap-6 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-color mb-2">Call Us</h3>
                <p className="text-muted mb-2">General Enquiries: +91 {SITE.phone}</p>
                <a href={CALL_URL} className="text-accent font-semibold hover:underline">Click to call now</a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-color mb-2">WhatsApp</h3>
                <p className="text-muted mb-2">Direct Chat with Master Tailor</p>
                <a
                  href={WHATSAPP_URL('Hi! I want to enquire about tailoring services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-500 font-semibold hover:underline"
                >
                  Start WhatsApp Chat
                </a>
              </div>
            </div>
          </div>

          <div className="bg-surface border border-accent/15 rounded-3xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-color mb-2">Business Hours</h3>
                <p className="text-muted">Monday - Saturday: 10:00 AM - 09:00 PM</p>
                <p className="text-muted">Sunday: 11:00 AM - 07:00 PM</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map Embed */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="h-[500px] rounded-3xl overflow-hidden border border-accent/15 grayscale hover:grayscale-0 transition-all duration-700"
        >
          <iframe
            src={SITE.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </main>
  );
}
