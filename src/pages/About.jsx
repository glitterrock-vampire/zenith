import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, Heart } from 'lucide-react';
import Footer from '@/components/shared/Footer';
import TeaLeafIcon from '@/components/shared/TeaLeafIcon';
import EnsoCircle from '@/components/shared/EnsoCircle';

const values = [
  {
    icon: 'leaf',
    title: 'Quality First',
    description: 'We personally visit tea gardens and work directly with farmers to ensure the highest quality leaves.'
  },
  {
    icon: Globe,
    title: 'Cultural Bridge',
    description: 'Every tea we import carries the traditions and stories of its homeland, creating connections across continents.'
  },
  {
    icon: Heart,
    title: 'Community',
    description: 'We believe tea brings people together. Our shop is a space for learning, sharing, and savoring.'
  }
];

const timeline = [
  {
    year: '2018',
    title: 'The Journey Begins',
    description: 'First trip to Kyoto, Japan. Fell in love with the art of the tea ceremony.'
  },
  {
    year: '2019',
    title: 'Expanding Horizons',
    description: 'Traveled to Darjeeling, India and Fujian, China to source authentic leaves.'
  },
  {
    year: '2020',
    title: 'Coming Home',
    description: 'Launched Cha in Kingston, bringing global tea culture to Jamaica.'
  },
  {
    year: '2024',
    title: 'Growing Together',
    description: 'Now sourcing from 7+ countries, serving a community of tea lovers across the island.'
  }
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-[#E8F0E8] to-white pt-24 pb-16 overflow-hidden">
        <motion.div 
          className="absolute top-10 right-10 text-[#B5C9B5]/20"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <EnsoCircle className="w-96 h-96" strokeWidth={0.8} />
        </motion.div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-[#7A9B7A] text-sm tracking-[0.3em] mb-4">私たちの物語</p>
            <h1 className="text-4xl md:text-6xl font-light text-[#3A5A3A] mb-6 leading-tight">
              A Jamaican's Love Letter
              <br />
              <span className="font-serif italic">to Global Tea Culture</span>
            </h1>
            <p className="text-[#6A8A6A] text-xl font-light leading-relaxed">
              From the Blue Mountains of Jamaica to the misty gardens of Japan, 
              our journey is about connecting cultures through the simple, 
              profound ritual of tea.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300&h=400&fit=crop"
                  alt="Tea ceremony"
                  className="rounded-2xl"
                />
                <img 
                  src="https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=300&h=400&fit=crop"
                  alt="Tea leaves"
                  className="rounded-2xl mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300&h=400&fit=crop"
                  alt="Tea garden"
                  className="rounded-2xl -mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=400&fit=crop"
                  alt="Tea preparation"
                  className="rounded-2xl"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-light text-[#3A5A3A] mb-6">
                It Started With <span className="font-serif italic">One Cup</span>
              </h2>
              <div className="space-y-4 text-[#6A8A6A] text-lg font-light leading-relaxed">
                <p>
                  Growing up in Jamaica, I knew tea as something warm and comforting — 
                  bush tea brewed by my grandmother, fragrant and healing. But it wasn't 
                  until I traveled to Japan that I understood tea could be so much more.
                </p>
                <p>
                  Sitting in a small tea house in Kyoto, watching a master carefully prepare 
                  matcha, I felt something shift. The deliberate movements, the reverence 
                  for the leaf, the quiet connection between host and guest — it was meditation 
                  in motion.
                </p>
                <p>
                  I knew then that I had to bring this experience home. Not to replace our 
                  Caribbean tea traditions, but to expand them. To show my community that 
                  across oceans and cultures, humans have always found peace and connection 
                  in a simple cup of tea.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#7A9B7A]" />
                <span className="text-[#5A7A5A]">Based in Kingston, Jamaica 🇯🇲</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F5F9F4]">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#7A9B7A] text-sm tracking-[0.3em] mb-3">価値観</p>
            <h2 className="text-3xl md:text-4xl font-light text-[#3A5A3A]">
              Our <span className="font-serif italic">Values</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center"
              >
                <div className="w-14 h-14 bg-[#E8F0E8] rounded-full flex items-center justify-center mx-auto mb-5">
                  {value.icon === 'leaf' ? (
                    <TeaLeafIcon className="w-6 h-6 text-[#5A7A5A]" strokeWidth={1.5} />
                  ) : (
                    <value.icon className="w-6 h-6 text-[#5A7A5A]" />
                  )}
                </div>
                <h3 className="text-xl text-[#3A5A3A] font-medium mb-3">{value.title}</h3>
                <p className="text-[#6A8A6A] font-light">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#7A9B7A] text-sm tracking-[0.3em] mb-3">旅</p>
            <h2 className="text-3xl md:text-4xl font-light text-[#3A5A3A]">
              Our <span className="font-serif italic">Journey</span>
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-10 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-[#E8F0E8] rounded-full flex items-center justify-center text-[#5A7A5A] font-medium text-sm">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-px h-full bg-[#D5E5D5] mt-2" />
                  )}
                </div>
                <div className="pb-10">
                  <h3 className="text-xl text-[#3A5A3A] font-medium mb-2">{item.title}</h3>
                  <p className="text-[#6A8A6A] font-light">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}