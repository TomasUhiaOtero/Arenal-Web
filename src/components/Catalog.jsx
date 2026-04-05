import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { DrawOutlineButton } from './ui/DrawOutlineButton';
import hero1 from '@img/hero1.webp';
import hero2 from '@img/hero2.webp';
import img3 from '@img/img 3.webp';

const categories = [
  {
    id: 'lenceria',
    name: 'Lencería',
    description: 'Conjuntos, sostenes, braguitas y más',
    image: hero1
  },
  {
    id: 'bikinis',
    name: 'Bikinis & Baño',
    description: 'Bikinis, bañadores, pareos y accessories',
    image: hero2
  },
  {
    id: 'cama',
    name: 'Ropa de Cama',
    description: 'Sábanas, edredones, fundas y más',
    image: img3
  }
];

export function Catalog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="catalogo" className="py-24 md:py-32 bg-[#fdfbf7]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-center"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--accent)] mb-4">
            Nuestra Colección
          </span>
          <h2 className="text-4xl md:text-5xl font-light !text-black">
            Catálogo
          </h2>
          <div className="mt-4 max-w-xl text-center">
            <p className="text-[#5c4d3d]">
              Explora nuestras categorías y descubre piezas exclusivas de las mejores marcas
            </p>
          </div>
        </motion.div>
        
        {/* Grid de categorías */}
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[var(--border)] mb-4 relative">
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>
              <h3 
                className="text-xl font-light mb-2 text-[#1a1a1a] group-hover:text-[var(--accent)] transition-colors"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {cat.name}
              </h3>
              <p className="text-sm text-[#5c4d3d] mb-4">
                {cat.description}
              </p>
              <div className="mt-auto pt-4">
                <DrawOutlineButton href={`#${cat.id}`} className="text-xs !py-3">
                  Ver Más
                </DrawOutlineButton>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Final */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-[#5c4d3d] mb-6">
            ¿No sabes qué elegir? Visítanos y te asesoramos personalmente
          </p>
          <DrawOutlineButton href="#contact">
            Contactar
          </DrawOutlineButton>
        </motion.div>
      </div>
    </section>
  );
}