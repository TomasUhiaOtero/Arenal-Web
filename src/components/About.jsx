import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { DrawOutlineButton } from './ui/DrawOutlineButton';

const mapEmbedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.851366309614!2d-8.8276898!3d42.3953228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2f68250e2fdfaf%3A0xa4153d5b3a08b944!2sR%C3%BAa%20Areal%2C%2018%2C%2036970%20Sanxenxo%2C%20Pontevedra!5e0!3m2!1ses!2ses!4v1704067200000!5m2!1ses!2ses';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-[#e5ded2]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#2d2418]">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Arenal"
                className="w-full h-full"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-[#b8860b] -z-10" />
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pl-12"
          >
            {/* Label */}
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xs tracking-[0.3em] uppercase text-[#b8860b] block mb-6"
            >
              Visítanos
            </motion.span>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl md:text-5xl font-light mb-8 !text-black"
            >
              Encuéntranos
            </motion.h2>

            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-8"
            >
              <p className="text-xl font-medium mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Rua Areal, 18
              </p>
              <p className="text-lg text-[#1a1a1a]">
                36970 Sanxenxo, Pontevedra
              </p>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-6 text-[#1a1a1a] leading-relaxed"
            >
              <p>
                En <strong>Arenal</strong>, creemos que cada persona merece sentirse especial. 
                Desde nuestra fundación, nos hemos dedicado a seleccionar las piezas más exclusivas 
                de lencería y baño para ofrecerte comodidad sin comprometer el estilo.
              </p>
              <p>
                Nuestra colección incluye las mejores marcas internacionales, desde bikinis elegantes 
                hasta ropa de cama de la más alta calidad. Cada pieza es elegida con cuidado para 
                garantizarque te sientas único/a.
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8"
            >
              <DrawOutlineButton
                href="https://www.google.com/maps/dir//Rua+Areal,+18,+36970+Sanxenxo,+Pontevedra"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo Llegar
              </DrawOutlineButton>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-[#c9bfa8]"
            >
              <div className="text-center lg:text-left">
                <span className="block text-3xl font-light" style={{ fontFamily: 'Playfair Display, serif' }}>15+</span>
                <span className="text-xs tracking-widest uppercase text-[#8b6914]">Años</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-3xl font-light" style={{ fontFamily: 'Playfair Display, serif' }}>50+</span>
                <span className="text-xs tracking-widest uppercase text-[#8b6914]">Marcas</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-3xl font-light" style={{ fontFamily: 'Playfair Display, serif' }}>10k+</span>
                <span className="text-xs tracking-widest uppercase text-[#8b6914]">Clientes</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
