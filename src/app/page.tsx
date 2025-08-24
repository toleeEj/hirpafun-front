'use client';
import { motion, Variants } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';

const featuredProjects = [
  {
    id: 1,
    title: 'Luxury Sofa',
    story: 'A handcrafted luxury sofa designed with comfort and elegance.',
    category: 'Living Room',
    imageUrl: '/images/sofa.jpg',
  },
  {
    id: 2,
    title: 'Modern Office Desk',
    story: 'A sleek wooden office desk combining style and function.',
    category: 'Office',
    imageUrl: '/images/desk.webp',
  },
  {
    id: 3,
    title: 'Outdoor Patio Set',
    story: 'Durable and stylish outdoor furniture for relaxing evenings.',
    category: 'Outdoor',
    imageUrl: '/images/out.jpg',
  },
  {
    id: 4,
    title: 'Classic Dining Table',
    story: 'A timeless dining table crafted with premium wood.',
    category: 'Dining',
    imageUrl: '/images/din.webp',
  },
  {
    id: 5,
    title: 'place to rest',
    story: 'for fun .',
    category: 'resting',
    imageUrl: '/images/furn.webp',
  },
];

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

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-amber-50 to-coral-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">

        {/* Hero Section */}
        <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden bg-gradient-to-r from-indigo-600 via-amber-500 to-coral-500">
          {/* Background image */}
          <div className="absolute inset-0 bg-[url('/images/hero.jpg')] bg-cover bg-center opacity-100" />

          {/* Smooth overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.6) 100%)',
            }}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 max-w-3xl px-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-teal-200">
              Transform Your Space with HirpaFun’s Craftsmanship
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/contact"
                className="bg-amber-200 text-indigo-900 font-semibold py-3 px-6 rounded-lg hover:bg-amber-300 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get a Free Quote
              </motion.a>
              <motion.a
                href="/products"
                className="bg-white text-indigo-900 font-semibold py-3 px-6 rounded-lg hover:bg-gray-100 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Now
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 px-4 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-coral-600">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((item) => (
              <motion.div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:bg-gradient-to-br from-teal-100 to-amber-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                viewport={{ once: true }}
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover rounded-t-2xl"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-indigo-800">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 mt-2">{item.story}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Category: {item.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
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

        {/* Testimonials */}
        <section className="py-20 px-4 bg-gradient-to-b from-amber-100 to-teal-100 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-coral-600">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: '“HirpaFun transformed our living room with a stunning custom sofa!”',
                author: '- Sarah M., Homeowner',
              },
              {
                quote: '“The office desk is both stylish and functional. Amazing craftsmanship!”',
                author: '- James T., Business Owner',
              },
              {
                quote: '“Their outdoor furniture made our patio a true oasis.”',
                author: '- Emily R., Customer',
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 hover:bg-gradient-to-br from-coral-100 to-amber-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-gray-700 italic">{testimonial.quote}</p>
                <p className="mt-4 font-semibold text-indigo-700">{testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
