import { useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { cn } from '@/lib/utils';

const brands = [
  { name: 'Intimissimi', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Intimissimi_logo.svg/200px-Intimissimi_logo.svg.png' },
  { name: 'Triumph', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Triumph_International_logo.svg/200px-Triumph_International_logo.svg.png' },
  { name: 'Wacoal', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Wacoal_logo.svg/200px-Wacoal_logo.svg.png' },
  { name: 'Frederic', logo: 'https://placehold.co/200x80/1a1a1a/ffffff?text=FREDERIC' },
  { name: 'Lise Charmel', logo: 'https://placehold.co/200x80/1a1a1a/ffffff?text=LISE+CHARMEL' },
  { name: 'Aubade', logo: 'https://placehold.co/200x80/1a1a1a/ffffff?text=AUBADE' },
  { name: 'Simone Pérèle', logo: 'https://placehold.co/200x80/1a1a1a/ffffff?text=SIMONE+PERELE' },
  { name: 'Primadonna', logo: 'https://placehold.co/200x80/1a1a1a/ffffff?text=PRIMADONNA' },
];

export function Brands() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Duplicate brands for infinite scroll effect
  const doubledBrands = [...brands, ...brands];

  return (
    <section id="marcas" className="py-24 md:py-32 bg-[#fdfbf7] overflow-hidden" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[#a89880] block mb-4">
            Colaboraciones Exclusivas
          </span>
          <h2 className="text-4xl md:text-5xl font-light !text-black">
            Nuestras Marcas
          </h2>
        </motion.div>

        {/* Brands Grid - Static */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center justify-center p-8 bg-white border border-[#d9d0c3] hover:border-[#b8860b] transition-colors"
            >
              <span className="text-xl font-light tracking-wider" style={{ fontFamily: 'Playfair Display, serif' }}>
                {brand.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Infinite Scroll Banner */}
        <div className="mt-20 relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#fdfbf7] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#fdfbf7] to-transparent z-10" />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="overflow-hidden"
          >
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-16 items-center"
              style={{ width: 'fit-content' }}
            >
              {doubledBrands.map((brand, i) => (
                <div
                  key={`${brand.name}-${i}`}
                  className="flex items-center gap-3 flex-shrink-0"
                >
                  <span 
                    className="text-2xl font-light whitespace-nowrap"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {brand.name}
                  </span>
                  <span className="text-[#d9d0c3]">•</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Additional text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16"
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <p className="text-[#5c4d3d]" style={{ maxWidth: '42rem', textAlign: 'center' }}>
            Trabajamos con las marcas más prestigiosas del sector para garantizarte 
            calidad, diseño y comodidad en cada pieza.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
