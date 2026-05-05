import { motion } from "framer-motion";
import { useListPackages, getListPackagesQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Check, X, Star } from "lucide-react";
import { Link } from "wouter";

const heroBg = "https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?w=1400&q=80";

export default function Packages() {
  const { data: packages, isLoading } = useListPackages({ query: { queryKey: getListPackagesQueryKey() } });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Packages" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Investment</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">Our Packages</motion.h1>
        </div>
      </div>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-serif text-2xl text-foreground/70 italic max-w-2xl mx-auto leading-relaxed">
              Every package reflects our commitment to excellence, with each element thoughtfully considered to serve your unique vision.
            </p>
            <div className="h-px w-20 bg-gold mx-auto mt-8" />
          </AnimatedSection>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-96 bg-muted animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {(packages ?? []).map((pkg, i) => (
                <AnimatedSection key={pkg.id} delay={i * 0.15}>
                  <motion.div
                    whileHover={{ y: -12, boxShadow: pkg.popular ? "0 30px 80px rgba(180,80,110,0.3)" : "0 20px 60px rgba(120,60,80,0.15)" }}
                    transition={{ duration: 0.35 }}
                    className={`relative border p-10 flex flex-col h-full ${
                      pkg.popular
                        ? "border-rose bg-rose text-white shadow-2xl"
                        : "border-card-border bg-card"
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-gold px-6 py-1.5">
                        <Star size={10} className="fill-foreground text-foreground" />
                        <span className="font-sans text-xs tracking-[0.2em] uppercase text-foreground">Most Loved</span>
                        <Star size={10} className="fill-foreground text-foreground" />
                      </div>
                    )}

                    <div className="mb-8">
                      <h3 className={`font-serif text-3xl mb-2 ${pkg.popular ? "text-white" : "text-foreground"}`}>{pkg.name}</h3>
                      <p className={`font-sans text-sm italic ${pkg.popular ? "text-white/70" : "text-muted-foreground"}`}>{pkg.tagline}</p>
                    </div>

                    <div className="mb-2">
                      <span className={`font-serif text-5xl ${pkg.popular ? "text-white" : "text-foreground"}`}>
                        ${pkg.price.toLocaleString()}
                      </span>
                    </div>
                    <p className={`font-sans text-xs mb-8 tracking-wide ${pkg.popular ? "text-white/50" : "text-muted-foreground"}`}>
                      Starting investment
                    </p>

                    <p className={`font-sans text-sm leading-relaxed mb-8 ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>
                      {pkg.description}
                    </p>

                    <ul className="space-y-3 mb-10 flex-1">
                      {(pkg.features as string[]).map((feat: string) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check size={14} className={`mt-0.5 shrink-0 ${pkg.popular ? "text-white/70" : "text-rose"}`} />
                          <span className={`font-sans text-sm ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`w-full py-4 font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300 ${
                          pkg.popular
                            ? "bg-white text-rose hover:bg-white/90"
                            : "border border-rose text-rose hover:bg-rose hover:text-white"
                        }`}
                      >
                        Select {pkg.name}
                      </motion.button>
                    </Link>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          )}

          {/* What's included note */}
          <AnimatedSection className="bg-blush p-10 text-center max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl text-foreground mb-4">All packages include</h3>
            <div className="h-px w-12 bg-gold mx-auto mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-sans text-muted-foreground">
              {[
                "Dedicated personal planner",
                "Initial discovery consultation",
                "Curated vendor recommendations",
                "Detailed budget management",
                "Day-of timeline creation",
                "Emergency support kit",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 justify-center">
                  <Check size={12} className="text-rose shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream">
        <div className="max-w-3xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Questions</p>
            <h2 className="font-serif text-5xl text-foreground">Frequently Asked</h2>
            <div className="h-px w-20 bg-gold mx-auto mt-6" />
          </AnimatedSection>
          <div className="space-y-6">
            {[
              { q: "Are the prices listed final?", a: "Our prices are starting investments. We customise every proposal to the unique scope of your wedding, and we will provide a detailed quote after our discovery consultation." },
              { q: "How far in advance should we book?", a: "We recommend booking at least 12 months in advance for full planning packages. For partial planning and coordination, 6 months is the minimum. Popular dates fill quickly." },
              { q: "Can we customise a package?", a: "Absolutely. Every couple's story is different, and we love crafting bespoke proposals. Contact us and we will design a package that perfectly fits your vision and budget." },
              { q: "Do you travel for destination weddings?", a: "Yes, we love destination weddings. We have planned celebrations in 23 countries and are well-versed in the logistics and legalities of international ceremonies." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="border-b border-border pb-6">
                  <h4 className="font-serif text-xl text-foreground mb-3">{item.q}</h4>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
