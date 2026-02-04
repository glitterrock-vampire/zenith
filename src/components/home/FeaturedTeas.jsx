import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const originFlags = {
  Japan: '🇯🇵',
  China: '🇨🇳',
  India: '🇮🇳',
  'Sri Lanka': '🇱🇰',
  Taiwan: '🇹🇼',
  Morocco: '🇲🇦',
  Kenya: '🇰🇪'
};

export default function FeaturedTeas({ teas }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const featured = teas.filter(t => t.featured).slice(0, 3);
  
  if (featured.length === 0) return null;

  return (
    <section ref={containerRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background text */}
      <motion.div 
        className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-light text-[#F5F9F4] whitespace-nowrap pointer-events-none select-none"
        animate={{ x: [0, -500] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        厳選 · SELECTION · 厳選 · SELECTION · 厳選 · SELECTION ·
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs tracking-[0.3em] text-[#9CB89C] block mb-4">001 — FEATURED</span>
            <h2 className="text-5xl md:text-7xl font-light text-[#3A5A3A] leading-none">
              Selected
              <br />
              <span className="text-[#7A9B7A]">Teas</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 md:mt-0"
          >
            <Link 
              to={createPageUrl('Collection')}
              className="group inline-flex items-center gap-2 text-sm tracking-wider text-[#5A7A5A] hover:text-[#3A5A3A] transition-colors"
            >
              VIEW ALL
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Tea grid */}
        <div className="grid md:grid-cols-3 gap-1">
          {featured.map((tea, index) => (
            <TeaCard key={tea.id} tea={tea} index={index} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TeaCard({ tea, index, isInView }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
    >
      <Link to={createPageUrl(`Collection?tea=${tea.id}`)}>
        <motion.div 
          className="group relative bg-[#FAFCFA] overflow-hidden"
          whileHover={{ backgroundColor: '#F0F5F0' }}
        >
          {/* Number */}
          <span className="absolute top-4 left-4 text-xs tracking-wider text-[#B5C9B5] z-10">
            00{index + 1}
          </span>

          {/* Image */}
          <motion.div 
            className="relative h-[400px] md:h-[500px] overflow-hidden"
            style={{ y }}
          >
            <motion.img 
              src={tea.image_url || `https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=600&fit=crop`}
              alt={tea.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />
            
            {/* Overlay on hover */}
            <motion.div 
              className="absolute inset-0 bg-[#3A5A3A]/0 group-hover:bg-[#3A5A3A]/20 transition-colors duration-500"
            />

            {/* Arrow */}
            <motion.div 
              className="absolute top-4 right-4 w-10 h-10 bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <ArrowUpRight className="w-5 h-5 text-[#3A5A3A]" />
            </motion.div>
          </motion.div>

          {/* Info */}
          <div className="p-6 border-t border-[#E8F0E8]">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs tracking-wider text-[#9CB89C] block mb-2">
                  {tea.type?.toUpperCase()}
                </span>
                <h3 className="text-xl text-[#3A5A3A] font-medium mb-1 group-hover:text-[#5A7A5A] transition-colors">
                  {tea.name}
                </h3>
                <p className="text-sm text-[#7A9B7A]">
                  {originFlags[tea.origin]} {tea.origin}
                </p>
              </div>
              <div className="text-right">
                <span className="text-lg font-medium text-[#3A5A3A]">
                  ${tea.price?.toLocaleString()}
                </span>
                <span className="block text-xs text-[#9CB89C]">JMD</span>
              </div>
            </div>

            {/* Flavor notes with reveal */}
            <motion.p 
              className="text-sm text-[#6A8A6A] mt-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              {tea.flavor_notes}
            </motion.p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}