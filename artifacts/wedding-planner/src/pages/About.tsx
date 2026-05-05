import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const heroBg = "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=1400&q=80";

const team = [
  {
    name: "Vivienne Laurent",
    role: "Founder & Creative Director",
    bio: "With over 12 years crafting luxury weddings across Europe and the Americas, Vivienne brings an unparalleled eye for beauty and an obsessive attention to detail.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80",
  },
  {
    name: "Isabelle Chen",
    role: "Lead Floral Designer",
    bio: "Trained at the prestigious Ecole des Fleurs in Paris, Isabelle transforms seasonal blooms into breathtaking narratives that speak to each couple's unique love.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80",
  },
  {
    name: "Marco Delacroix",
    role: "Venue & Logistics Director",
    bio: "Marco's global network of extraordinary venues and meticulous logistical expertise ensure every celebration unfolds without a single imperfect moment.",
    image: "https://images.unsplash.com/photo-1506634572416-48cdfe530110?w=400&q=80",
  },
];

const values = [
  { title: "Elegance in Every Detail", desc: "We believe that true luxury lives in the details — the way a candle flickers, the texture of a ribbon, the precise weight of a menu card. Nothing escapes our notice." },
  { title: "Your Vision, Amplified", desc: "We are not here to impose our aesthetic. We are here to understand your vision and then elevate it beyond what you imagined possible." },
  { title: "Absolute Presence", desc: "On your wedding day, you should be fully present — emotional, joyful, undistracted. We carry every operational burden so you can experience every moment." },
  { title: "Relationships That Last", desc: "We build deep, lasting relationships with our couples and vendor partners. This is not transactional — it is a privilege we never take for granted." },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-[500px] flex items-end overflow-hidden">
        <img src={heroBg} alt="About" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">About Eternelle</motion.h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80"
                  alt="Our story"
                  className="w-full object-cover"
                  style={{ aspectRatio: "4/5" }}
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blush hidden md:block" />
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">Est. 2012, San Francisco</p>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Born From a Love of Love</h2>
              <div className="h-px w-16 bg-gold mb-8" />
              <div className="space-y-5 font-sans text-sm text-muted-foreground leading-relaxed">
                <p>
                  Eternelle was founded in 2012 by Vivienne Laurent, who after a decade photographing weddings across Europe, realised that the couples she most admired shared something in common: they were present. Not managing vendors, not worrying about timelines — just living their most important day fully.
                </p>
                <p>
                  She built Eternelle with a singular mission: to create the conditions for complete presence. Every system, every relationship, every meticulously planned detail exists in service of that single moment when two people look at each other and feel the whole world disappear.
                </p>
                <p>
                  Twelve years and 487 weddings later, we remain a boutique studio — intentionally small, deeply personal, and obsessively focused on the couples we serve.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "487+", label: "Weddings" },
                  { value: "12", label: "Years" },
                  { value: "23", label: "Countries" },
                ].map(item => (
                  <div key={item.label} className="text-center border-r border-border last:border-0">
                    <p className="font-serif text-3xl text-rose">{item.value}</p>
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">What We Believe</p>
            <h2 className="font-serif text-5xl text-foreground mb-4">Our Philosophy</h2>
            <div className="h-px w-20 bg-gold mx-auto" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-8 border border-card-border bg-card"
                >
                  <h3 className="font-serif text-xl text-foreground mb-4">{v.title}</h3>
                  <div className="h-px w-10 bg-gold mb-5" />
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">The People Behind the Magic</p>
            <h2 className="font-serif text-5xl text-foreground mb-4">Meet the Team</h2>
            <div className="h-px w-20 bg-gold mx-auto" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.15}>
                <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="group text-center">
                  <div className="overflow-hidden mb-6" style={{ aspectRatio: "3/4" }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-foreground mb-1">{member.name}</h3>
                  <p className="font-sans text-xs tracking-[0.2em] uppercase text-rose mb-4">{member.role}</p>
                  <div className="h-px w-10 bg-gold mx-auto mb-5" />
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-foreground text-center">
        <AnimatedSection>
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-background/40 mb-6">Start the Conversation</p>
          <h2 className="font-serif text-5xl text-background mb-8">We Cannot Wait to Meet You</h2>
          <div className="h-px w-16 bg-[hsl(38,55%,65%)] mx-auto mb-10" />
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-12 py-4 border border-background/40 text-background font-sans text-sm tracking-[0.2em] uppercase hover:bg-background hover:text-foreground transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Begin Your Story <ArrowRight size={14} />
            </motion.button>
          </Link>
        </AnimatedSection>
      </section>
    </div>
  );
}
