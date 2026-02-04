import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, MapPin } from 'lucide-react';
import TeaLeafIcon from '@/components/shared/TeaLeafIcon';

export default function JamaicaStory() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  return (
    <section ref={containerRef} className="py-32 bg-white relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #3A5A3A 1px, transparent 1px),
            linear-gradient(to bottom, #3A5A3A 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <motion.div
            className="relative h-[500px] lg:h-[700px]"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
          >
            {/* Main image */}
            <motion.div 
              className="absolute top-0 left-0 w-[70%] h-[60%] overflow-hidden"
              style={{ y: y1 }}
            >
              <div className="absolute inset-0 border border-[#E8F0E8] -m-3 pointer-events-none" />
              <img 
                src="https://images.unsplash.com/photo-1580541631950-7282082b53ce?w=500&h=600&fit=crop"
                alt="Tea preparation"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Secondary image */}
            <motion.div 
              className="absolute bottom-0 right-0 w-[60%] h-[50%] overflow-hidden"
              style={{ y: y2, rotate }}
            >
              <img 
                src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=500&fit=crop"
                alt="Tea ceremony"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating element */}
            <motion.div 
              className="absolute top-1/2 right-1/4 text-[#E8F0E8]"
              style={{ y: y2 }}
            >
              <TeaLeafIcon className="w-32 h-32" strokeWidth={0.5} />
            </motion.div>

            {/* Location badge */}
            <motion.div 
              className="absolute bottom-20 left-[60%] bg-[#3A5A3A] text-white p-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm tracking-wider">KINGSTON, JA</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-xs tracking-[0.3em] text-[#9CB89C] block mb-4">003 — OUR STORY</span>
            
            <h2 className="text-5xl md:text-6xl font-light text-[#3A5A3A] leading-[1.1] mb-8">
              Island Roots,
              <br />
              <span className="text-[#7A9B7A]">World Flavors</span>
            </h2>
            
            <div className="space-y-6 text-[#6A8A6A] text-lg font-light leading-relaxed mb-10">
              <p>
                From the vibrant shores of Jamaica, we've built bridges to tea gardens 
                across the globe. What started as a personal journey through Japan's 
                misty matcha fields has grown into a passion for connecting cultures.
              </p>
              <p>
                Each leaf we import carries centuries of tradition — from the ceremonial 
                precision of Japan, to the ancient wisdom of China, to the bold warmth 
                of Indian chai.
              </p>
            </div>

            {/* Stats inline */}
            <div className="flex gap-12 mb-10 py-8 border-y border-[#E8F0E8]">
              {[
                { value: '7+', label: 'Countries' },
                { value: '50+', label: 'Varieties' },
                { value: '∞', label: 'Cups of Joy' },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="text-3xl font-light text-[#3A5A3A] block">{stat.value}</span>
                  <span className="text-xs tracking-[0.15em] text-[#9CB89C]">{stat.label.toUpperCase()}</span>
                </div>
              ))}
            </div>

            <Link to={createPageUrl('About')}>
              <motion.button 
                className="group inline-flex items-center gap-3 text-[#5A7A5A] text-sm tracking-wider"
                whileHover={{ x: 5 }}
              >
                <span className="border-b border-current pb-1">READ FULL STORY</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}