'use client';

import Link from 'next/link';
import { EnvelopeIcon } from '@heroicons/react/24/solid';
import { motion, Variants } from 'framer-motion';

// Parent (container) variants – only stagger/delay here
const containerVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

// Child (items) variants – duration/ease here
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function Footer() {
  return (
    <motion.footer
      className="bg-amber-950 text-white px-4 py-12 font-sans shadow-inner"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        variants={containerVariants}
      >
        {/* 📍 Contact Info */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4 tracking-wide">Contact Us</h3>
          <address className="not-italic text-sm text-gray-300 space-y-2 leading-relaxed">
            <p>123 Furniture Lane, Design City, DC 12345</p>
            <p>Phone: (123) 456-7890</p>
            <p>Email: info@hirpafun.com</p>
          </address>
        </motion.div>

        {/* 🌐 Social Media */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4 tracking-wide">Follow Us</h3>
          <div className="flex gap-4 text-sm">
            {[
              { name: 'Facebook', url: 'https://facebook.com' },
              { name: 'Instagram', url: 'https://instagram.com' },
              { name: 'Twitter', url: 'https://twitter.com' },
            ].map((social) => (
              <Link
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 transition-colors duration-200 ease-in-out"
              >
                {social.name}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* 📨 Newsletter */}
        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4 tracking-wide">Newsletter</h3>
          <form className="flex flex-col gap-3">
            <div className="flex overflow-hidden rounded-lg shadow-sm ring-1 ring-gray-300 focus-within:ring-2 focus-within:ring-yellow-400 transition">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 text-sm placeholder-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-yellow-400 hover:bg-yellow-500 transition-all duration-200 px-4 flex items-center justify-center"
              >
                <EnvelopeIcon className="h-5 w-5 text-amber-950" />
              </button>
            </div>
            <p className="text-gray-300 text-xs leading-snug">
              Subscribe for design tips and exclusive offers!
            </p>
          </form>
        </motion.div>
      </motion.div>

      {/* 📄 Footer Bottom */}
      <motion.div
        className="mt-10 text-center text-xs text-gray-400"
        variants={itemVariants}
      >
        <p>&copy; {new Date().getFullYear()} HirpaFun. All rights reserved.</p>
      </motion.div>
    </motion.footer>
  );
}
