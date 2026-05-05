import { motion } from "framer-motion";
import { useListServices, getListServicesQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactNode> = {
    Calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    Flower2: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M12 22v-4"/><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M12 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z"/><path d="M12 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z"/></svg>,
    MapPin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
    UtensilsCrossed: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2l-6 8h6v5a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-3"/></svg>,
    Camera: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>,
    Music: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>,
    Heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    Plane: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>,
  };
  return <div className="w-8 h-8">{icons[name] ?? icons["Calendar"]}</div>;
}

const heroBg = "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1400&q=80";

export default function Services() {
  const { data: services, isLoading } = useListServices({ query: { queryKey: getListServicesQueryKey() } });

  return (
    <div className="min-h-screen">
      {/* Page Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Services" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3"
          >
            What We Do
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-5xl md:text-7xl text-white"
          >
            Our Services
          </motion.h1>
        </div>
      </div>

      {/* Services grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-serif text-2xl text-foreground/70 italic max-w-2xl mx-auto leading-relaxed">
              Every service is delivered with an obsessive attention to detail and an unshakeable commitment to your vision.
            </p>
            <div className="h-px w-20 bg-gold mx-auto mt-8" />
          </AnimatedSection>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-48 bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {(services ?? []).map((service, i) => (
                <AnimatedSection key={service.id} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-6 p-8 border border-card-border hover:border-rose/40 bg-card group transition-all duration-300"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-full bg-blush flex items-center justify-center group-hover:bg-rose transition-colors duration-300 text-rose group-hover:text-white">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-rose transition-colors">{service.name}</h3>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process section */}
      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">How It Works</p>
            <h2 className="font-serif text-5xl text-foreground mb-4">Our Process</h2>
            <div className="h-px w-20 bg-gold mx-auto" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "We begin with a deep conversation about your love story, vision, and dreams." },
              { step: "02", title: "Curation", desc: "We build your bespoke proposal — venues, vendors, florals, and a detailed budget." },
              { step: "03", title: "Creation", desc: "Every element comes to life as we bring your vision into reality with precision." },
              { step: "04", title: "Celebration", desc: "Your day unfolds seamlessly while you are completely present and at ease." },
            ].map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.15}>
                <div className="text-center">
                  <p className="font-serif text-6xl text-rose/20 mb-4">{item.step}</p>
                  <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-center">
        <AnimatedSection>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-background/40 mb-6">Ready to Begin?</p>
          <h2 className="font-serif text-4xl md:text-5xl text-background mb-8">Let Us Create Something Beautiful</h2>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 border border-background/40 text-background font-sans text-sm tracking-[0.2em] uppercase hover:bg-background hover:text-foreground transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Get in Touch <ArrowRight size={14} />
            </motion.button>
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
