import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, ArrowDown } from 'lucide-react';
import EnsoCircle from '@/components/shared/EnsoCircle';

export default function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

  return (
    <motion.section 
      style={{ scale }}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#FAFCFA]"
    >
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #3A5A3A 1px, transparent 1px),
            linear-gradient(to bottom, #3A5A3A 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating elements with parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 right-[15%] text-[#5A7A5A]/10"
      >
        <EnsoCircle className="w-[400px] h-[400px]" strokeWidth={0.5} />
      </motion.div>



      {/* Main content */}
      <div className="container mx-auto w-full min-w-0 px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-screen py-16 lg:py-32">
          
          {/* Left column - Typography */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Ticker tape style */}
              <div className="flex items-center gap-4 mb-8 overflow-hidden">
                <motion.div 
                  className="flex gap-4 text-xs tracking-[0.3em] text-[#7A9B7A] uppercase"
                  animate={{ x: [0, -200] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {[...Array(10)].map((_, i) => (
                    <span key={i} className="whitespace-nowrap flex items-center gap-4">
                      <span>茶</span>
                      <span>•</span>
                      <span>CHA</span>
                      <span>•</span>
                      <span>TEA</span>
                      <span>•</span>
                      <span>Jamaica</span>
                      <span>•</span>
                    </span>
                  ))}
                </motion.div>
              </div>

              <h1 className="relative">
                <motion.span 
                  className="block text-[12vw] lg:text-[8vw] font-light text-[#3A5A3A] leading-[0.85] tracking-tight"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  From
                </motion.span>
                
                <motion.span 
                  className="block text-[12vw] lg:text-[8vw] font-light text-[#3A5A3A] leading-[0.85] tracking-tight"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <span className="text-[#5A7A5A]">Leaf</span>
                </motion.span>

                <motion.span 
                  className="block text-[12vw] lg:text-[8vw] font-light text-[#3A5A3A] leading-[0.85] tracking-tight"
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  to You
                </motion.span>
              </h1>

              {/* Animated tea type */}
              <motion.div 
                className="mt-8 flex items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <span className="text-sm text-[#9CB89C] tracking-wider">NOW SERVING</span>
                <span className="h-px flex-1 bg-[#D5E5D5] max-w-[100px]" />
                <span className="text-[#5A7A5A] font-medium tracking-wide">Green · Black · Oolong</span>
              </motion.div>

              {/* CTA */}
              <motion.div 
                className="mt-12 flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <Link to={createPageUrl('Collection')}>
                  <motion.button 
                    className="group relative px-8 py-4 bg-[#3A5A3A] text-white text-sm tracking-wider overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      EXPLORE COLLECTION
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <motion.div 
                      className="absolute inset-0 bg-[#2A4A2A]"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </Link>

                <Link to={createPageUrl('About')}>
                  <motion.button 
                    className="group px-8 py-4 border border-[#C5D5C5] text-[#5A7A5A] text-sm tracking-wider hover:border-[#5A7A5A] transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span className="flex items-center gap-3">
                      OUR STORY
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Tea photograph */}
          <div className="min-w-0 lg:col-span-5 relative">
            <div className="absolute -inset-4 border border-[#D5E5D5]" />
            <div className="absolute -inset-8 border border-[#E8F0E8]" />
            <div className="relative overflow-hidden bg-[#E8F0E8]">
              <img
                src="/images/tea-hero.jpg"
                alt="Glass cup of tea beside a ceramic teapot on a wooden tray"
                className="block w-full h-auto lg:h-[600px] lg:object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
          style={{ opacity }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs tracking-[0.3em] text-[#9CB89C]">SCROLL</span>
          <ArrowDown className="w-4 h-4 text-[#9CB89C]" />
        </motion.div>
      </div>

      {/* Side text */}
      <motion.div 
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:block"
        style={{ opacity }}
      >
        <p className="text-xs tracking-[0.5em] text-[#B5C9B5] writing-mode-vertical transform -rotate-180"
          style={{ writingMode: 'vertical-rl' }}
        >
          一期一会 · ICHIGO ICHIE · ONE ENCOUNTER
        </p>
      </motion.div>

      <motion.div 
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:block"
        style={{ opacity }}
      >
        <p className="text-xs tracking-[0.5em] text-[#B5C9B5]"
          style={{ writingMode: 'vertical-rl' }}
        >
          2024 · JAMAICA · 茶
        </p>
      </motion.div>
    </motion.section>
  );
}