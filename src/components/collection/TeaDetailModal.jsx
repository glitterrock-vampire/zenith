import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TeaLeafIcon from '@/components/shared/TeaLeafIcon';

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
  Green: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=700&fit=crop',
  Black: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&h=700&fit=crop',
  Oolong: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=700&fit=crop',
  White: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=600&h=700&fit=crop',
  Herbal: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=700&fit=crop',
  'Pu-erh': 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=600&h=700&fit=crop'
};

export default function TeaDetailModal({ tea, onClose }) {
  if (!tea) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 md:h-full">
              <img 
                src={tea.image_url || defaultImages[tea.type] || defaultImages.Green}
                alt={tea.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3A5A3A]/30 to-transparent md:hidden" />
            </div>

            {/* Content */}
            <div className="p-8 relative">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-[#F5F9F4] rounded-full flex items-center justify-center hover:bg-[#E8F0E8] transition-colors"
              >
                <X className="w-4 h-4 text-[#5A7A5A]" />
              </button>

              <div className="mb-6">
                <p className="text-xs text-[#9CB89C] tracking-wider mb-2">{tea.type}</p>
                <h2 className="text-3xl font-light text-[#3A5A3A] mb-2">{tea.name}</h2>
                <p className="text-2xl text-[#5A7A5A] font-medium">JMD ${tea.price?.toLocaleString()}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E8F0E8] rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-[#5A7A5A]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#7A9B7A]">Origin</p>
                    <p className="text-[#3A5A3A]">{originFlags[tea.origin]} {tea.origin}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E8F0E8] rounded-full flex items-center justify-center">
                    <TeaLeafIcon className="w-5 h-5 text-[#5A7A5A]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-[#7A9B7A]">Type</p>
                    <p className="text-[#3A5A3A]">{tea.type} Tea</p>
                  </div>
                </div>

                {tea.flavor_notes && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E8F0E8] rounded-full flex items-center justify-center">
                      <Tag className="w-5 h-5 text-[#5A7A5A]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#7A9B7A]">Flavor Notes</p>
                      <p className="text-[#3A5A3A]">{tea.flavor_notes}</p>
                    </div>
                  </div>
                )}
              </div>

              {tea.description && (
                <p className="text-[#6A8A6A] leading-relaxed mb-6">
                  {tea.description}
                </p>
              )}

              <Button className="w-full bg-[#5A7A5A] hover:bg-[#4A6A4A] text-white py-6 rounded-full">
                Inquire About This Tea
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}