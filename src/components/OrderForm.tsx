import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, User, Phone, MapPin, Scissors } from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    details: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi BT Designer! I want to place an order.
    Name: ${formData.name}
    Phone: ${formData.phone}
    Address: ${formData.address}
    Order Details: ${formData.details}`;

    window.open(WHATSAPP_URL(message), '_blank');
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Custom Tailoring</p>
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-color mb-4">Place Your Order</h2>
        <p className="text-muted text-base max-w-xl mx-auto">
          Fill in your details below. We'll contact you on WhatsApp to discuss measurements and design.
        </p>
      </motion.div>

      <motion.form
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1}
        onSubmit={handleSubmit}
        className="bg-surface border border-accent/15 rounded-3xl p-8 shadow-2xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-muted text-sm font-medium mb-2 flex items-center gap-2">
              <User className="w-4 h-4 text-accent" /> Full Name
            </label>
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full bg-raised border border-color rounded-xl px-4 py-3 text-color focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-muted text-sm font-medium mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4 text-accent" /> Phone Number
            </label>
            <input
              required
              type="tel"
              placeholder="+91"
              className="w-full bg-raised border border-color rounded-xl px-4 py-3 text-color focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-muted text-sm font-medium mb-2 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent" /> Delivery Address
          </label>
          <input
            required
            type="text"
            placeholder="Complete Address"
            className="w-full bg-raised border border-color rounded-xl px-4 py-3 text-color focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <div className="mb-8">
          <label className="block text-muted text-sm font-medium mb-2 flex items-center gap-2">
            <Scissors className="w-4 h-4 text-accent" /> Order Details
          </label>
          <textarea
            required
            rows={4}
            placeholder="Specify what you want to get tailored (e.g., Embroidered Blazer, Wedding Sherwani, etc.)"
            className="w-full bg-raised border border-color rounded-xl px-4 py-3 text-color focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-lg shadow-xl shadow-green-900/40 transition-all duration-300 hover:scale-[1.02]"
        >
          <MessageCircle className="w-6 h-6" />
          Send Order to WhatsApp
        </button>
      </motion.form>
    </section>
  );
}
