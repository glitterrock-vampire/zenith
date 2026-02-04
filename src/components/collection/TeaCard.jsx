import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const originFlags = {
  Japan: '🇯🇵',
  China: '🇨🇳',
  India: '🇮🇳',
  'Sri Lanka': '🇱🇰',
  Taiwan: '🇹🇼',
  Morocco: '🇲🇦',
  Kenya: '🇰🇪'
};

const defaultImages = {
  Green: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=500&fit=crop',
  Black: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=500&fit=crop',
  Oolong: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=500&fit=crop',
  White: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=400&h=500&fit=crop',
  Herbal: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=500&fit=crop',
  'Pu-erh': 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=400&h=500&fit=crop'
};

export default function TeaCard({ tea, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-2xl mb-4 bg-[#F5F9F4]">
        <img 
          src={tea.image_url || defaultImages[tea.type] || defaultImages.Green}
          alt={tea.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3A5A3A]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Origin badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs">
          <span className="mr-1">{originFlags[tea.origin]}</span>
          <span className="text-[#5A7A5A]">{tea.origin}</span>
        </div>
        
        {/* Arrow */}
        <div className="absolute bottom-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 text-[#5A7A5A]" />
        </div>
      </div>
      
      <div className="px-1">
        <p className="text-xs text-[#9CB89C] tracking-wider mb-1">{tea.type}</p>
        <h3 className="text-lg text-[#3A5A3A] font-medium mb-1 group-hover:text-[#5A7A5A] transition-colors">
          {tea.name}
        </h3>
        <p className="text-[#6A8A6A] text-sm line-clamp-1 mb-2">{tea.flavor_notes}</p>
        <p className="text-[#5A7A5A] font-medium">JMD ${tea.price?.toLocaleString()}</p>
      </div>
    </motion.div>
  );
}