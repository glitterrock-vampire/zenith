import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TeaLeafIcon from '@/components/shared/TeaLeafIcon';

const navLinks = [
  { name: 'Home', page: 'Home' },
  { name: 'Collection', page: 'Collection' },
  { name: 'About', page: 'About' },
  { name: 'Contact', page: 'Contact' },
];

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = currentPageName === 'Home';

  // Handle scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial scroll position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isHome && !scrolled 
          ? 'bg-transparent border-transparent' 
          : 'bg-white border-gray-200 shadow-md'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Link to={createPageUrl('Home')} className="flex items-center gap-2 group">
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <TeaLeafIcon 
                    className="w-7 h-7 text-black transition-colors duration-300"
                    strokeWidth={1.2} 
                  />
                </motion.div>
                <motion.span 
                  className="text-2xl font-light tracking-wide text-black transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  茶 Cha
                </motion.span>
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.page}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                >
                  <Link
                    to={createPageUrl(link.page)}
                    className={`text-sm tracking-wide transition-all duration-300 relative group ${
                      currentPageName === link.page
                        ? 'text-black font-medium'
                        : 'text-black/80 hover:text-black'
                    }`}
                  >
                    {link.name}
                    {/* Underline animation */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 bg-black origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{
                        width: '100%',
                        transformOrigin: 'left'
                      }}
                    />
                    {/* Active state underline */}
                    {currentPageName === link.page && (
                      <motion.div
                        className="absolute bottom-0 left-0 h-0.5 bg-black"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{ width: '100%' }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-black transition-colors duration-300"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <motion.div
                  animate={{ rotate: mobileMenuOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.div>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="md:hidden bg-white border-t border-[#E8F0E8]"
            >
              <div className="container mx-auto px-6 py-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.page}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: index * 0.1,
                      ease: "easeOut"
                    }}
                  >
                    <Link
                      to={createPageUrl(link.page)}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-3 text-lg transition-all duration-300 relative group ${
                        currentPageName === link.page
                          ? 'text-black font-medium'
                          : 'text-black/80 hover:text-black'
                      }`}
                    >
                      {link.name}
                      {/* Mobile underline animation */}
                      <motion.div
                        className="absolute bottom-0 left-0 h-0.5 bg-black origin-left"
                        initial={{ scaleX: 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{
                          width: '100%',
                          transformOrigin: 'left'
                        }}
                      />
                      {/* Mobile active state underline */}
                      {currentPageName === link.page && (
                        <motion.div
                          className="absolute bottom-0 left-0 h-0.5 bg-black"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          style={{ width: '100%' }}
                        />
                      )}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Page Content */}
      <main className={currentPageName === 'Home' ? '' : 'pt-20'}>
        {children}
      </main>
    </div>
  );
}