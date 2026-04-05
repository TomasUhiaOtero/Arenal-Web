import { motion } from 'motion/react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fdfbf7] py-16 border-t border-[#d9d0c3]">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.a
              href="#"
              className="text-2xl font-light tracking-[0.2em] uppercase block mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
              whileHover={{ scale: 1.02 }}
            >
              Arenal
            </motion.a>
            <p className="text-[#a89880] text-sm leading-relaxed">
              Tu destino para lencería exclusiva, bikinis y ropa de cama de las mejores marcas internacionales.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 text-[#2d2418]">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <a href="#catalogo" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  About
                </a>
              </li>
              <li>
                <a href="#marcas" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Marcas
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 text-[#2d2418]">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Términos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-[#5c4d3d] hover:text-[#b8860b] transition-colors text-sm">
                  Cookies
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-6 text-[#2d2418]">Síguenos</h4>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 border border-[#d9d0c3] hover:border-[#b8860b] text-[#5c4d3d] hover:text-[#b8860b] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 border border-[#d9d0c3] hover:border-[#b8860b] text-[#5c4d3d] hover:text-[#b8860b] transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#d9d0c3] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#a89880]">
            © {currentYear} Arenal. Todos los derechos reservados.
          </p>
          <p className="text-xs text-[#a89880]">
            Diseñado con elegancia
          </p>
        </div>
      </div>
    </footer>
  );
}
