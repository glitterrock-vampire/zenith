import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Instagram, Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import TeaLeafIcon from '@/components/shared/TeaLeafIcon';

export default function Footer() {
  return (
    <footer className="bg-[#3A5A3A] text-white relative overflow-hidden">
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[30vw] font-light text-white/[0.03] whitespace-nowrap">
          茶
        </span>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <TeaLeafIcon className="w-8 h-8 text-white/80" strokeWidth={1} />
              <span className="text-2xl font-light tracking-wide">茶 Cha</span>
            </div>
            <p className="text-white/50 font-light leading-relaxed max-w-sm mb-8">
              Bridging tea cultures from Japan, China, India, and beyond — 
              to the heart of Jamaica.
            </p>
            <p className="text-sm text-white/30 tracking-[0.2em]">
              一期一会 · ONE ENCOUNTER, ONE CHANCE
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs tracking-[0.2em] text-white/40 mb-6">EXPLORE</h4>
            <ul className="space-y-4">
              {['Home', 'Collection', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={createPageUrl(item)} 
                    className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs tracking-[0.2em] text-white/40 mb-6">CONNECT</h4>
            <div className="space-y-4 text-white/70">
              <p>Kingston, Jamaica 🇯🇲</p>
              <a 
                href="mailto:hello@chatea.jm" 
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@chatea.jm
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                @chatea.jm
              </a>
            </div>
          </div>

          {/* Newsletter tease */}
          <div className="md:col-span-2">
            <h4 className="text-xs tracking-[0.2em] text-white/40 mb-6">HOURS</h4>
            <div className="space-y-2 text-sm text-white/50">
              <p>Mon–Fri: 9am–7pm</p>
              <p>Sat: 10am–6pm</p>
              <p>Sun: 11am–4pm</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/30">
            © 2024 Cha Tea. All rights reserved.
          </p>
          
          {/* Scroll to top */}
          <motion.button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs tracking-[0.2em] text-white/40 hover:text-white/70 transition-colors flex items-center gap-2"
            whileHover={{ y: -2 }}
          >
            BACK TO TOP
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 10V2M2 6l4-4 4 4" />
            </svg>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}