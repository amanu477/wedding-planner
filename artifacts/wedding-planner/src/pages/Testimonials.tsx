import { motion } from "framer-motion";
import { useListTestimonials, getListTestimonialsQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Star, Quote } from "lucide-react";

const heroBg = "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1400&q=80";

export default function Testimonials() {
  const { data: testimonials, isLoading } = useListTestimonials({ query: { queryKey: getListTestimonialsQueryKey() } });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Love Stories" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">What Our Couples Say</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">Love Stories</motion.h1>
        </div>
      </div>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-serif text-2xl text-foreground/70 italic max-w-2xl mx-auto leading-relaxed">
              The greatest honour we receive is the trust of our couples. Here are the words they chose to share.
            </p>
            <div className="h-px w-20 bg-gold mx-auto mt-8" />
          </AnimatedSection>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-64 bg-muted animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(testimonials ?? []).map((t, i) => (
                <AnimatedSection key={t.id} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(120,60,80,0.12)" }}
                    transition={{ duration: 0.3 }}
                    className="bg-card border border-card-border p-10 flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} size={14} className="fill-[hsl(38,55%,60%)] text-[hsl(38,55%,60%)]" />
                        ))}
                      </div>
                      <Quote size={32} className="text-rose/15" />
                    </div>

                    <p className="font-serif text-lg text-foreground italic leading-relaxed mb-8 flex-1">
                      "{t.quote}"
                    </p>

                    <div className="flex items-center gap-4 pt-6 border-t border-border">
                      {t.imageUrl && (
                        <img
                          src={t.imageUrl}
                          alt={t.coupleNames}
                          className="w-14 h-14 rounded-full object-cover border-2 border-[hsl(38,55%,70%)]"
                        />
                      )}
                      <div>
                        <p className="font-serif text-lg text-foreground">{t.coupleNames}</p>
                        <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground">
                          {t.location} · {t.weddingDate}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-blush">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "5-Star Reviews" },
              { value: "487+", label: "Happy Couples" },
              { value: "4.9", label: "Average Rating" },
              { value: "12", label: "Years of Excellence" },
            ].map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.1}>
                <p className="font-serif text-4xl text-rose mb-2">{item.value}</p>
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground">{item.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
