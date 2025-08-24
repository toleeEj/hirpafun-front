'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

// Animation variants consistent with About page
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      when: 'beforeChildren',
    },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

// ✅ Static products data (using images from /public/images/)
const products = [
  {
    id: 1,
    title: 'Luxury Sofa',
    story: 'A handcrafted luxury sofa designed with comfort and elegance.',
    category: 'Living Room',
    imageUrl: '/images/sofa.jpg',
    min_price: '1000',
  },
  {
    id: 2,
    title: 'Modern Office Desk',
    story: 'A sleek wooden office desk combining style and function.',
    category: 'Office',
    imageUrl: '/images/desk.webp',

    min_price: '1050',
  },
  {
    id: 3,
    title: 'Outdoor Patio Set',
    story: 'Durable and stylish outdoor furniture for relaxing evenings.',
    category: 'Outdoor',
    imageUrl: '/images/out.jpg',
    min_price: '1940',
  },
  {
    id: 4,
    title: 'Classic Dining Table',
    story: 'A timeless dining table crafted with premium wood.',
    category: 'Dining',
    imageUrl: '/images/din.webp',
    min_price: '1500',
  },
  {
    id: 5,
    title: 'place to rest',
    story: 'for fun .',
    category: 'resting',
    imageUrl: '/images/furn.webp',
  },
];

export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-coral-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="relative bg-gradient-to-r from-indigo-700 via-amber-600 to-coral-600 text-white py-16 sm:py-24 px-4 text-center overflow-hidden"
        >
          {/* Background texture */}
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.25 }} // slightly more visible
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-[url('/images/wood-texture.jpg')] bg-cover bg-center grayscale"
          />

          {/* Dark overlay to ensure text pops */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Title */}
          <motion.h1
            variants={fadeInUp}
            className="relative text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-white"
          >
            Our Furniture Collection
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="relative text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto"
          >
            Discover our handcrafted furniture, designed to elevate your home or office with timeless elegance.
          </motion.p>
        </motion.section>


        {/* Products Section */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-20 px-4 max-w-7xl mx-auto"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-5xl font-bold text-indigo-700 text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600"
          >
            Explore Our Crafted Pieces
          </motion.h2>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                className="bg-gradient-to-br from-teal-50 to-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-teal-100 hover:to-amber-100 group"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={product.imageUrl}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover rounded-t-2xl border-b-2 border-teal-200 group-hover:border-coral-200 transition-colors duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-indigo-700 group-hover:text-coral-600">
                    {product.title}
                  </h3>
                  <p className="text-gray-700 mt-2 leading-relaxed">{product.story}</p>
                  <p className="text-indigo-700 font-bold mt-2">
                    Starting at ${product.min_price}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <motion.div
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        href="/contact"
                        className="bg-coral-500 text-black font-semibold py-2 px-4 rounded-lg hover:bg-amber-500 transition-colors duration-300 text-center"
                      >
                        Request a Quote
                      </Link>
                    </motion.div>
                    <motion.div
                      variants={fadeInUp}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                    
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
}
