import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionTemplate, useMotionValue } from 'motion/react';
import { useForm } from 'react-hook-form';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 3000);
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-[#e5ded2] text-[#2d2418]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[var(--accent)] block mb-4">
              Contáctanos
            </span>
            <h2 className="text-4xl md:text-5xl font-light mb-8 !text-black">
              Estamos Aquí
            </h2>
            <p className="text-[var(--text)] mb-12 max-w-md text-center">
              ¿Tienes alguna pregunta sobre nuestros productos o necesitas asesoramiento? 
              Estamos aquí para ayudarte.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 w-full max-w-xs">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center"
              >
                <span className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                  Teléfono
                </span>
                <a 
                  href="tel:+34999999999" 
                  className="text-lg hover:text-[var(--accent)] transition-colors"
                >
                  +34 999 999 999
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-center"
              >
                <span className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                  Email
                </span>
                <a 
                  href="mailto:hola@arenal.com" 
                  className="text-lg hover:text-[var(--accent)] transition-colors"
                >
                  hola@arenal.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-center"
              >
                <span className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                  Redes Sociales
                </span>
                <div className="flex gap-4 justify-center">
                  <a href="#" className="text-lg hover:text-[var(--accent)] transition-colors">Instagram</a>
                  <a href="#" className="text-lg hover:text-[var(--accent)] transition-colors">Facebook</a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#f5f0e8] p-8 border border-[#d9d0c3] text-center"
              >
                <span className="text-xl block mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                  ¡Mensaje Enviado!
                </span>
                <p className="text-[#5c4d3d]">Gracias por contactarnos. Te responderemos pronto.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" aria-label="Formulario de contacto">
                <div>
                  <label htmlFor="name" className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                    Nombre
                  </label>
                  <input
                    id="name"
                    {...register('name', { required: true })}
                    type="text"
                    className="w-full bg-transparent border-b border-[var(--border)] py-3 text-[var(--text-h)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    placeholder="Tu nombre"
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className="text-xs text-red-600 block mt-1" role="alert" aria-live="polite">
                      Este campo es requerido
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                    type="email"
                    className="w-full bg-transparent border-b border-[var(--border)] py-3 text-[var(--text-h)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    placeholder="tu@email.com"
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className="text-xs text-red-600 block mt-1" role="alert" aria-live="polite">
                      Email inválido
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    {...register('phone')}
                    type="tel"
                    className="w-full bg-transparent border-b border-[var(--border)] py-3 text-[var(--text-h)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                    placeholder="+34 000 000 000"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-xs tracking-widest uppercase text-[var(--accent)] block mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    {...register('message', { required: true })}
                    rows={4}
                    className="w-full bg-transparent border-b border-[var(--border)] py-3 text-[var(--text-h)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
                    placeholder="¿En qué podemos ayudarte?"
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <span id="message-error" className="text-xs text-red-600 block mt-1" role="alert" aria-live="polite">
                      Este campo es requerido
                    </span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-10 py-4 text-xs tracking-[0.2em] uppercase bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors w-full"
                >
                  Enviar Mensaje
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
