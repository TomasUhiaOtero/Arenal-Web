import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { DrawOutlineButton } from './ui/DrawOutlineButton';
import heroImg from '@img/HeroArenal.png';

// Elegant background image
const bgImage = heroImg;

const heroText = "Elegancia y Confort";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const letters = heroText.split('');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.img
        src={bgImage}
        alt="Hero"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: 'cover', objectPosition: 'center center' }}
        loading="eager"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 1.1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />

     

      {/* Main content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <div className="text-center lg:text-left">
            {/* Small text above */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs tracking-[0.3em] uppercase text-white/60 mb-1"
            >
              Lencería & Baño
            </motion.p>

            {/* Animated title - letter by letter */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light leading-none -mb-3 text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 50 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.3 + i * 0.05,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="inline-block"
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg text-white/70 mb-8 max-w-md mx-auto lg:mx-0"
            >
              Descubre nuestra colección exclusiva de lencería, bikinis y ropa de cama diseñada para ti.
            </motion.p>

            {/* CTA Button */}
            <DrawOutlineButton href="#marcas">
              Ver Colección
            </DrawOutlineButton>
          </div>
        </div>
      </div>
    </section>
  );
}
