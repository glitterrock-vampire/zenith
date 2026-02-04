import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const origins = ['All', 'Japan', 'China', 'India', 'Sri Lanka', 'Taiwan', 'Morocco', 'Kenya'];
const types = ['All', 'Green', 'Black', 'Oolong', 'White', 'Herbal', 'Pu-erh'];

export default function TeaFilters({ selectedOrigin, setSelectedOrigin, selectedType, setSelectedType }) {
  return (
    <div className="space-y-6">
      {/* Origin Filter */}
      <div>
        <p className="text-sm text-[#7A9B7A] tracking-wider mb-3">ORIGIN</p>
        <div className="flex flex-wrap gap-2">
          {origins.map((origin) => (
            <Button
              key={origin}
              variant={selectedOrigin === origin ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedOrigin(origin)}
              className={
                selectedOrigin === origin 
                  ? "bg-[#5A7A5A] hover:bg-[#4A6A4A] text-white rounded-full"
                  : "border-[#C5D5C5] text-[#5A7A5A] hover:bg-[#E8F0E8] rounded-full"
              }
            >
              {origin}
            </Button>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <p className="text-sm text-[#7A9B7A] tracking-wider mb-3">TYPE</p>
        <div className="flex flex-wrap gap-2">
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType(type)}
              className={
                selectedType === type 
                  ? "bg-[#5A7A5A] hover:bg-[#4A6A4A] text-white rounded-full"
                  : "border-[#C5D5C5] text-[#5A7A5A] hover:bg-[#E8F0E8] rounded-full"
              }
            >
              {type}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}