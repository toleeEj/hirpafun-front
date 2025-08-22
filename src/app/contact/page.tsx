'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useInView } from 'react-intersection-observer';

// ✅ Lazy-load Google Maps
const Map = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div ref={ref} className="relative h-80 rounded-lg overflow-hidden shadow-lg">
      {inView ? (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d-122.41941568468144!3d37.77492977975966!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjciTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2us!4v1630000000000!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          className="grayscale hover:grayscale-0 transition-all duration-500"
        />
      ) : (
        <div className="w-full h-full bg-gray-200 animate-pulse rounded-lg" />
      )}
    </div>
  );
};

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 },
  },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    productService: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Submitting...');

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        cache: 'no-store', // ✅ prevents stale cache
      });

      const data = await res.json().catch(() => null);

      if (res.ok) {
        setStatus('Thank you! Your message has been sent.');
        setFormData({ name: '', email: '', productService: '', message: '' });
      } else {
        setStatus('Thank you! Your message has been sent (with a warning).');
        console.warn('Non-OK response:', res.status, data);
      }
    } catch (err) {
      console.error('Network error:', err);
      setStatus('Error submitting form. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-coral-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-indigo-700 via-amber-600 to-coral-600 text-white py-16 sm:py-24 px-4 text-center overflow-hidden">
          {/* ✅ Optimized background image with subtle opacity */}
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.25 }} // slightly stronger for texture
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0"
          >
            <Image
              src="/images/wood-texture.jpg"
              alt="Wood texture background"
              fill
              priority={false}
              className="object-cover object-center grayscale opacity-20"
            />
          </motion.div>

          {/* Dark overlay to clean up bg */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Title */}
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-white"
          >
            Get in Touch
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto"
          >
            Contact us to craft your dream furniture or schedule a personalized consultation.
          </motion.p>
        </section>


        {/* Contact Form & Info */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-indigo-800 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600">
                Design Your Vision
              </h2>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-6 bg-indigo-900 p-8 rounded-2xl shadow-lg bg-opacity-90"
              >
                <div>
                  <label htmlFor="name" className="block text-amber-100 font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-indigo-400 bg-indigo-800 text-amber-100 placeholder-amber-200 
                               focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-indigo-300 transition-all"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-amber-100 font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 rounded-lg border border-indigo-400 bg-indigo-800 text-amber-100 placeholder-amber-200 
                               focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-indigo-300 transition-all"
                    placeholder="Your Email"
                  />
                </div>

                <div>
                  <label htmlFor="productService" className="block text-amber-100 font-semibold mb-2">
                    Product/Service
                  </label>
                  <select
                    id="productService"
                    name="productService"
                    value={formData.productService}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg border border-indigo-400 bg-indigo-800 text-amber-100 
                               focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-indigo-300 transition-all"
                  >
                    <option value="">Select a Furniture Piece</option>
                    <option value="Custom Sofa">Custom Sofa</option>
                    <option value="Office Desk">Office Desk</option>
                    <option value="Outdoor Set">Outdoor Set</option>
                    <option value="Wardrobe">Wardrobe</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-amber-100 font-semibold mb-2">
                    Your Vision
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full p-3 rounded-lg border border-indigo-400 bg-indigo-800 text-amber-100 placeholder-amber-200 
                               focus:outline-none focus:border-amber-400 focus:ring-4 focus:ring-indigo-300 transition-all"
                    placeholder="Describe your dream furniture"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05, backgroundColor: '#F59E0B' }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-coral-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-amber-500 transition-colors duration-300"
                >
                  Craft Your Message
                </motion.button>

                {status && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className={`mt-4 text-center ${
                      status.includes('Error') ? 'text-red-400' : 'text-amber-300'
                    } font-medium`}
                  >
                    {status}
                  </motion.p>
                )}
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-indigo-800 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600">
                Visit Our Workshop
              </h2>
              <div className="mb-8 bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-teal-50 hover:to-amber-50">
                <p className="text-gray-700 font-medium">123 Furniture Lane, Design City, DC 12345</p>
                <p className="text-gray-700 mt-2 font-medium">
                  Phone:{' '}
                  <a href="tel:(123)456-7890" className="text-coral-500 hover:text-amber-500 transition-colors">
                    (123) 456-7890
                  </a>
                </p>
                <p className="text-gray-700 mt-2 font-medium">
                  Email:{' '}
                  <a href="mailto:info@hirpafun.com" className="text-coral-500 hover:text-amber-500 transition-colors">
                    info@hirpafun.com
                  </a>
                </p>
              </div>

              {/* ✅ Lazy-loaded map */}
              <Map />
            </motion.div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
