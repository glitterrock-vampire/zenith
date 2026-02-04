import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { teaAPI } from '@/api/teaService';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

import TeaFilters from '@/components/collection/TeaFilters';
import TeaCard from '@/components/collection/TeaCard';
import TeaDetailModal from '@/components/collection/TeaDetailModal';
import Footer from '@/components/shared/Footer';

export default function Collection() {
  const [selectedOrigin, setSelectedOrigin] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedTea, setSelectedTea] = useState(null);

  const { data: response, isLoading } = useQuery({
    queryKey: ['teas'],
    queryFn: () => teaAPI.getAllTeas()
  });

  /** @type {Array<{id: number, name: string, origin: string, type: string, description?: string, flavor_notes?: string, price: number, image_url?: string, featured?: boolean}>} */
  const teas = response?.data || [];

  const filteredTeas = teas.filter((tea) => {
    const originMatch = selectedOrigin === 'All' || tea.origin === selectedOrigin;
    const typeMatch = selectedType === 'All' || tea.type === selectedType;
    return originMatch && typeMatch;
  });

  return (
    <div className="min-h-screen bg-[#FAFCFA]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#E8F0E8] to-[#FAFCFA] pt-24 pb-12">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-[#7A9B7A] text-sm tracking-[0.3em] mb-3">コレクション</p>
            <h1 className="text-4xl md:text-6xl font-light text-[#3A5A3A] mb-4">
              Tea <span className="font-serif italic">Collection</span>
            </h1>
            <p className="text-[#6A8A6A] text-lg font-light max-w-xl mx-auto">
              Explore our curated selection of premium teas from around the world
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 mb-10 shadow-sm"
          >
            <TeaFilters 
              selectedOrigin={selectedOrigin}
              setSelectedOrigin={setSelectedOrigin}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#7A9B7A] animate-spin" />
            </div>
          ) : filteredTeas.length === 0 ? (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-4xl mb-4">🍃</p>
              <p className="text-[#6A8A6A] text-lg">No teas found matching your criteria</p>
              <p className="text-[#9CB89C]">Try adjusting your filters</p>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredTeas.map((tea, index) => (
                <TeaCard 
                  key={tea.id}
                  tea={tea}
                  index={index}
                  onClick={() => setSelectedTea(tea)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Detail Modal */}
      {selectedTea && (
        <TeaDetailModal 
          tea={selectedTea}
          onClose={() => setSelectedTea(null)}
        />
      )}
    </div>
  );
}