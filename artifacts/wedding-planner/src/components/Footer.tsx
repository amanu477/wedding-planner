import { Link } from "wouter";
import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";

import { useState } from "react";

function PinterestIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-background/80 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl text-background tracking-widest mb-4">Eternelle</h3>
            <div className="h-px w-16 bg-[hsl(38_55%_65%)] mb-6" />
            <p className="text-sm leading-relaxed text-background/60 font-sans">
              Crafting unforgettable celebrations with grace, passion, and an unwavering eye for beauty.
            </p>
            <div className="flex gap-4 mt-8">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: PinterestIcon, label: "Pinterest" },
              ].map(({ Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  whileHover={{ y: -3, color: "hsl(38, 55%, 65%)" }}
                  className="text-background/50 hover:text-[hsl(38,55%,65%)] transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-background/40 mb-6">Navigate</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/gallery", label: "Gallery" },
                { href: "/packages", label: "Packages" },
                { href: "/about", label: "About Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="text-sm text-background/60 hover:text-background cursor-pointer transition-colors font-sans tracking-wide"
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-background/40 mb-6">Services</h4>
            <ul className="space-y-3">
              {["Full Planning", "Floral Design", "Venue Curation", "Photography", "Entertainment", "Honeymoon"].map((s) => (
                <li key={s}>
                  <Link href="/services">
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="text-sm text-background/60 hover:text-background cursor-pointer transition-colors font-sans tracking-wide"
                    >
                      {s}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase text-background/40 mb-6">Inspiration</h4>
            <p className="text-sm text-background/60 font-sans mb-5 leading-relaxed">
              Receive our curated journal of wedding inspiration, seasonal trends, and planning tips.
            </p>
            {subscribed ? (
              <p className="text-sm text-[hsl(38,55%,65%)] font-sans">Thank you for subscribing.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-transparent border-b border-background/20 focus:border-[hsl(38,55%,65%)] text-background placeholder:text-background/30 text-sm font-sans py-2 outline-none transition-colors"
                  required
                />
                <motion.button
                  whileHover={{ letterSpacing: "0.3em" }}
                  type="submit"
                  className="text-xs tracking-[0.2em] uppercase text-[hsl(38,55%,65%)] font-sans text-left transition-all duration-300"
                >
                  Subscribe
                </motion.button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/30 font-sans tracking-widest">
            © 2025 Eternelle Wedding Planners. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Contact"].map((item) => (
              <span key={item} className="text-xs text-background/30 hover:text-background/60 cursor-pointer font-sans tracking-wide transition-colors">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
