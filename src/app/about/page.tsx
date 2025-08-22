'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';

// Animation variants with color transitions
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
    } 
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

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-coral-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-indigo-800 via-amber-700 to-red-800 text-white py-16 sm:py-24 px-4 text-center overflow-hidden">
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60 z-0"></div>

          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.2 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute inset-0 bg-[url('/images/wood-texture.jpg')] bg-cover bg-center z-0"
          />

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative z-10 text-4xl md:text-6xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-200 to-coral-200"
          >
            About HirpaFun
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="relative z-10 text-lg md:text-2xl text-gray-100 max-w-3xl mx-auto"
          >
            Crafting high-quality, custom furniture to transform your home or office with vibrant elegance.
          </motion.p>
        </section>


        {/* Mission & Vision */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-indigo-700 text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600"
          >
            Our Mission & Vision
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            <motion.div 
              variants={fadeInUp} 
              className="bg-gradient-to-br from-teal-50 to-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-teal-100 hover:to-amber-100"
            >
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To create sustainable, beautiful, and functional furniture that reflects your unique style and enhances your living spaces.
              </p>
            </motion.div>
            <motion.div 
              variants={fadeInUp} 
              className="bg-gradient-to-br from-coral-50 to-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br hover:from-coral-100 hover:to-amber-100"
            >
              <h3 className="text-2xl font-semibold text-indigo-700 mb-4">Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading provider of custom furniture, blending craftsmanship with modern design for homes and offices worldwide.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-4 bg-gradient-to-b from-amber-100 to-teal-100 max-w-7xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-indigo-700 text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-coral-600"
          >
            Our Story
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-700 max-w-3xl mx-auto leading-relaxed text-lg"
          >
            Founded in 2010, HirpaFun began as a small workshop dedicated to crafting bespoke furniture. Over the years, we’ve grown into a trusted name, combining local craftsmanship with innovative design to deliver pieces that tell a story. Our commitment to quality and customer satisfaction drives everything we do.
          </motion.p>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-indigo-700 text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600"
          >
            Meet Our Team
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                name: 'Anna Smith',
                role: 'Lead Designer',
                description: 'Anna brings creativity and precision to every custom piece.',
                image: '/images/hirpa.webp',
                gradient: 'from-teal-500 to-indigo-500',
              },
              {
                name: 'Mark Johnson',
                role: 'Master Craftsman',
                description: 'Mark’s expertise ensures every piece is built to last.',
                image: '/images/hirr.jpg',
                gradient: 'from-coral-500 to-amber-500',
              },
              {
                name: 'Lisa Brown',
                role: 'Customer Relations',
                description: 'Lisa ensures every client has a seamless experience.',
                image: '/images/hr.jpg',
                gradient: 'from-indigo-500 to-teal-500',
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`relative bg-white rounded-2xl shadow-lg p-6 text-center overflow-hidden group hover:bg-gradient-to-t ${member.gradient} hover:shadow-2xl transition-all duration-300`}
              >
                <div className="relative h-48 w-48 mx-auto mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover rounded-full transform group-hover:scale-105 transition-transform duration-300 border-4 border-teal-200 group-hover:border-coral-200"
                  />
                </div>
                <h3 className="text-xl font-semibold text-indigo-800 group-hover:text-white">{member.name}</h3>
                <p className="text-gray-600 font-medium group-hover:text-teal-100">{member.role}</p>
                <p className="text-gray-500 mt-3 leading-relaxed group-hover:text-white">{member.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Why Choose HirpaFun */}
        <section className="py-20 px-4 bg-gradient-to-b from-teal-100 to-coral-100 max-w-7xl mx-auto">
          <motion.h2
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-indigo-700 text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600"
          >
            Why Choose HirpaFun
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                title: 'Quality',
                description: 'Premium materials and expert craftsmanship in every piece.',
                gradient: 'from-teal-500 to-indigo-500',
              },
              {
                title: 'Durability',
                description: 'Built to last, our furniture stands the test of time.',
                gradient: 'from-coral-500 to-amber-500',
              },
              {
                title: 'Custom Design',
                description: 'Tailored solutions to match your unique style.',
                gradient: 'from-indigo-500 to-teal-500',
              },
              {
                title: 'Local Craftsmanship',
                description: 'Proudly crafted by skilled artisans in our community.',
                gradient: 'from-amber-500 to-coral-500',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br ${item.gradient}`}
              >
                <h3 className="text-xl font-semibold text-indigo-800 mb-3 group-hover:text-white">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-teal-100">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}