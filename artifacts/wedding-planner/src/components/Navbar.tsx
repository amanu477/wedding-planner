import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/packages", label: "Packages" },
  { href: "/testimonials", label: "Love Stories" },
  { href: "/blog", label: "Journal" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isHome = location === "/";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "glass shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="cursor-pointer"
            >
              <span
                className={`font-serif text-2xl tracking-widest transition-colors duration-300 ${
                  scrolled || !isHome ? "text-rose-dark" : "text-white"
                }`}
              >
                Eternelle
              </span>
              <div
                className={`h-px mt-0.5 transition-colors duration-300 ${
                  scrolled || !isHome ? "bg-gold" : "bg-white/60"
                }`}
              />
            </motion.div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <motion.span
                    whileHover={{ y: -1 }}
                    className={`text-sm tracking-widest uppercase font-sans cursor-pointer transition-colors duration-300 relative group ${
                      scrolled || !isHome
                        ? active
                          ? "text-rose"
                          : "text-foreground/70 hover:text-rose"
                        : active
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px transition-all duration-300 ${
                        active ? "w-full bg-current" : "w-0 group-hover:w-full bg-current"
                      }`}
                    />
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`px-6 py-2 text-sm tracking-widest uppercase font-sans border transition-all duration-300 ${
                  scrolled || !isHome
                    ? "border-rose text-rose hover:bg-rose hover:text-white"
                    : "border-white/70 text-white hover:bg-white hover:text-rose-dark"
                }`}
              >
                Begin Your Story
              </motion.button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden transition-colors duration-300 ${
              scrolled || !isHome ? "text-foreground" : "text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 glass flex flex-col items-center justify-center gap-8 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link href={link.href}>
                  <span className="text-2xl font-serif tracking-widest text-rose-dark cursor-pointer hover:text-rose transition-colors">
                    {link.label}
                  </span>
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06 }}
            >
              <Link href="/contact">
                <button className="mt-4 px-8 py-3 border border-rose text-rose font-sans text-sm tracking-widest uppercase hover:bg-rose hover:text-white transition-all">
                  Begin Your Story
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
