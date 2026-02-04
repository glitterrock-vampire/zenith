import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import EnsoCircle from '@/components/shared/EnsoCircle';

const origins = [
  { 
    country: 'Japan', 
    flag: '🇯🇵', 
    character: '日本',
    teas: 'Matcha · Sencha · Gyokuro',
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&h=600&fit=crop',
    color: '#5A7A5A'
  },
  { 
    country: 'China', 
    flag: '🇨🇳', 
    character: '中国',
    teas: 'Pu-erh · Dragon Well · Oolong',
    image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=400&h=600&fit=crop',
    color: '#7A5A5A'
  },
  { 
    country: 'India', 
    flag: '🇮🇳', 
    character: 'भारत',
    teas: 'Darjeeling · Assam · Chai',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=600&fit=crop',
    color: '#5A6A7A'
  },
  { 
    country: 'Sri Lanka', 
    flag: '🇱🇰', 
    character: 'ශ්‍රී',
    teas: 'Ceylon Black · White Tea',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=600&fit=crop',
    color: '#6A7A5A'
  },
];

export default function OriginsSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} className="py-32 bg-[#F5F9F4] relative overflow-hidden">
      {/* Animated background element */}
      <motion.div 
        className="absolute top-0 right-0 text-[#E8F0E8]"
        style={{ x }}
      >
        <EnsoCircle className="w-[600px] h-[600px]" strokeWidth={0.5} />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] text-[#9CB89C] block mb-4">002 — ORIGINS</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="text-5xl md:text-7xl font-light text-[#3A5A3A] leading-none max-w-xl">
              Where Tea
              <br />
              <span className="text-[#7A9B7A]">Becomes Art</span>
            </h2>
            <p className="text-[#6A8A6A] text-lg font-light max-w-md leading-relaxed">
              We source from cultures where tea isn't just a drink — it's centuries of tradition, ritual, and craftsmanship.
            </p>
          </div>
        </motion.div>

        {/* Origins horizontal scroll */}
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide -mx-6 px-6">
            {origins.map((origin, index) => (
              <motion.div
                key={origin.country}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="flex-shrink-0 w-[280px] md:w-[320px] group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-white">
                  {/* Image */}
                  <div className="relative h-[350px] md:h-[420px] overflow-hidden">
                    <motion.img 
                      src={origin.image}
                      alt={origin.country}
                      className="w-full h-full object-cover"
                      animate={{ 
                        scale: hoveredIndex === index ? 1.1 : 1,
                        filter: hoveredIndex !== null && hoveredIndex !== index ? 'grayscale(100%)' : 'grayscale(0%)'
                      }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                    
                    {/* Character */}
                    <motion.span 
                      className="absolute top-4 right-4 text-4xl text-white/40 font-light"
                      animate={{ opacity: hoveredIndex === index ? 1 : 0.4 }}
                    >
                      {origin.character}
                    </motion.span>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{origin.flag}</span>
                        <h3 className="text-xl text-white font-medium">{origin.country}</h3>
                      </div>
                      <motion.p 
                        className="text-white/70 text-sm"
                        animate={{ y: hoveredIndex === index ? 0 : 10, opacity: hoveredIndex === index ? 1 : 0.7 }}
                      >
                        {origin.teas}
                      </motion.p>
                    </div>
                  </div>

                  {/* Hover indicator bar */}
                  <motion.div 
                    className="h-1"
                    style={{ backgroundColor: origin.color }}
                    animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll hint */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-[#F5F9F4] to-transparent w-20 h-full pointer-events-none md:hidden" />
        </div>

        {/* Stats row */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-[#D5E5D5]"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {[
            { value: '7', label: 'COUNTRIES' },
            { value: '50+', label: 'VARIETIES' },
            { value: '100%', label: 'AUTHENTIC' },
            { value: '∞', label: 'PASSION' },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center md:text-left">
              <motion.span 
                className="text-4xl md:text-5xl font-light text-[#3A5A3A] block"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                {stat.value}
              </motion.span>
              <span className="text-xs tracking-[0.2em] text-[#9CB89C]">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}