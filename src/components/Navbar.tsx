'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bars3Icon, XMarkIcon, CubeIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-amber-900/95 backdrop-blur-md text-amber-50 sticky top-0 z-50 shadow-md hover:shadow-lg transition-shadow duration-300 border-b border-amber-800/30"
    >
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo/Brand */}
          <Link href="/" className="flex items-center gap-2 text-2xl font-serif font-bold tracking-tight hover:text-amber-200 transition-colors duration-200">
            <CubeIcon className="h-7 w-7 text-amber-200" />
            <span>
              <span className="text-amber-200">Hirpa</span>Fun
            </span>
          </Link>

          {/* Desktop Navigation (centered absolutely) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 space-x-8">
            <NavLink href="/" text="Home" />
            <NavLink href="/about" text="About" />
            <NavLink href="/products" text="Products" />
            <NavLink href="/contact" text="Contact" />
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-md text-amber-50 hover:text-amber-200 hover:bg-amber-800/50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-amber-900 transition-all"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation (Animated) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-amber-800/95 backdrop-blur-sm border-t border-amber-700/30 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <MobileNavLink href="/" text="Home" toggleMenu={toggleMenu} />
              <MobileNavLink href="/about" text="About" toggleMenu={toggleMenu} />
              <MobileNavLink href="/products" text="Products" toggleMenu={toggleMenu} />
              <MobileNavLink href="/contact" text="Contact" toggleMenu={toggleMenu} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

type NavLinkProps = {
  href: string;
  text: string;
};

const NavLink = ({ href, text }: NavLinkProps) => (
  <Link
    href={href}
    className="relative px-3 py-2 font-medium font-sans text-amber-100 hover:text-amber-50 transition-colors duration-200 group"
  >
    {text}
    <motion.span
      layoutId="nav-underline"
      className="absolute left-1/2 -translate-x-1/2 bottom-1 h-0.5 w-0 bg-amber-200 group-hover:w-4/5 transition-all duration-300"
    />
  </Link>
);

type MobileNavLinkProps = {
  href: string;
  text: string;
  toggleMenu: () => void;
};

const MobileNavLink = ({ href, text, toggleMenu }: MobileNavLinkProps) => (
  <Link
    href={href}
    onClick={toggleMenu}
    className="block px-3 py-2 rounded-md text-base font-medium text-amber-100 hover:text-amber-50 hover:bg-amber-700/50 transition-colors duration-200"
  >
    {text}
  </Link>
);
