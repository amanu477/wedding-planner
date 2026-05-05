import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  useListPackages,
  getListPackagesQueryKey,
  useListTestimonials,
  getListTestimonialsQueryKey,
  useListGallery,
  getListGalleryQueryKey,
  useListServices,
  getListServicesQueryKey,
  useGetStats,
  getGetStatsQueryKey,
  useListBlogPosts,
  getListBlogPostsQueryKey,
} from "@workspace/api-client-react";
import FloatingPetals from "@/components/FloatingPetals";
import AnimatedSection from "@/components/AnimatedSection";
import { Star, ChevronLeft, ChevronRight, Check, ArrowRight } from "lucide-react";

// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=85"
          alt="Wedding"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/60" />
      </motion.div>

      <FloatingPetals />

      <motion.div
        style={{ opacity }}
        className="relative z-20 text-center text-white px-6 max-w-4xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.4em" }}
          animate={{ opacity: 1, letterSpacing: "0.3em" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-sans text-xs uppercase tracking-[0.3em] text-white/70 mb-6"
        >
          Luxury Wedding Planning
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-6xl md:text-8xl leading-none tracking-wide mb-6"
        >
          Your Love,
          <br />
          <em className="italic font-light">Our Artistry</em>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="h-px w-32 bg-[hsl(38,55%,65%)] mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="font-sans text-lg md:text-xl text-white/80 max-w-xl mx-auto leading-relaxed mb-10"
        >
          We turn the most important day of your life into an extraordinary celebration that echoes through eternity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "hsl(340,40%,62%)", borderColor: "hsl(340,40%,62%)" }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 border border-white/80 text-white font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300 hover:bg-rose hover:border-rose"
            >
              Begin Your Story
            </motion.button>
          </Link>
          <Link href="/gallery">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 font-sans text-sm tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors flex items-center gap-2"
            >
              View Our Work <ArrowRight size={14} />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-12 bg-white/40"
        />
        <span className="text-white/40 font-sans text-xs tracking-[0.2em] uppercase">Scroll</span>
      </motion.div>
    </div>
  );
}

// ─── Stats ──────────────────────────────────────────────────────────────────
function StatsSection() {
  const { data: stats } = useGetStats({ query: { queryKey: getGetStatsQueryKey() } });
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const items = stats
    ? [
        { value: stats.weddingsPlanned, label: "Weddings Planned", suffix: "+" },
        { value: stats.yearsExperience, label: "Years of Excellence", suffix: "" },
        { value: stats.countriesServed, label: "Countries Served", suffix: "+" },
        { value: stats.averageRating, label: "Average Rating", suffix: "/5.0" },
      ]
    : [];

  return (
    <section ref={ref} className="py-20 bg-foreground text-background">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <CountUp value={item.value} suffix={item.suffix} active={inView} />
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-background/50 mt-2">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CountUp({ value, suffix, active }: { value: number; suffix: string; active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const end = value;
    const duration = 1800;
    const step = duration / 60;
    const increment = end / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplay(end);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start * 10) / 10);
      }
    }, step);
    return () => clearInterval(timer);
  }, [active, value]);

  return (
    <p className="font-serif text-4xl md:text-5xl text-background tracking-wide">
      {Number.isInteger(value) ? Math.round(display) : display.toFixed(1)}
      <span className="text-[hsl(38,55%,65%)] text-2xl">{suffix}</span>
    </p>
  );
}

// ─── Services Preview ────────────────────────────────────────────────────────
function ServicesPreview() {
  const { data: services } = useListServices({ query: { queryKey: getListServicesQueryKey() } });
  const preview = services?.slice(0, 4) ?? [];

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">What We Offer</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4">
            Services of Distinction
          </h2>
          <div className="h-px w-20 bg-gold mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {preview.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(120,60,80,0.15)" }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-card-border p-8 text-center group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-blush flex items-center justify-center mx-auto mb-6 group-hover:bg-rose transition-colors duration-300">
                  <div className="w-6 h-6 text-rose group-hover:text-white transition-colors duration-300">
                    <ServiceIcon name={service.iconName} />
                  </div>
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{service.name}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12" delay={0.4}>
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 border border-rose text-rose font-sans text-sm tracking-[0.2em] uppercase hover:bg-rose hover:text-white transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              All Services <ArrowRight size={14} />
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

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
  return <>{icons[name] ?? icons["Calendar"]}</>;
}

// ─── Gallery Preview ─────────────────────────────────────────────────────────
function GalleryPreview() {
  const { data: gallery } = useListGallery({ query: { queryKey: getListGalleryQueryKey() } });
  const preview = gallery?.slice(0, 6) ?? [];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Our Portfolio</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4">Moments of Beauty</h2>
          <div className="h-px w-20 bg-gold mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {preview.map((item, i) => (
            <AnimatedSection key={item.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden group cursor-pointer"
                style={{ aspectRatio: i === 0 || i === 5 ? "4/5" : "3/4" }}
              >
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  className="absolute bottom-0 left-0 right-0 p-5 text-white"
                >
                  <p className="font-serif text-lg">{item.coupleNames}</p>
                  <p className="font-sans text-xs tracking-widest uppercase text-white/70">{item.weddingDate}</p>
                </motion.div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link href="/gallery">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 border border-rose text-rose font-sans text-sm tracking-[0.2em] uppercase hover:bg-rose hover:text-white transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Full Gallery <ArrowRight size={14} />
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Testimonials Carousel ───────────────────────────────────────────────────
function TestimonialsSection() {
  const { data: testimonials } = useListTestimonials({ query: { queryKey: getListTestimonialsQueryKey() } });
  const [index, setIndex] = useState(0);
  const list = testimonials ?? [];

  useEffect(() => {
    if (list.length === 0) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % list.length), 5000);
    return () => clearInterval(t);
  }, [list.length]);

  const current = list[index];

  return (
    <section className="py-24 bg-blush relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200" alt="" className="w-full h-full object-cover" />
      </div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Love Stories</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4">What Couples Say</h2>
          <div className="h-px w-20 bg-gold mx-auto" />
        </AnimatedSection>

        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-[hsl(38,55%,60%)] text-[hsl(38,55%,60%)]" />
                ))}
              </div>
              <p className="font-serif text-2xl md:text-3xl text-foreground italic leading-relaxed mb-10 max-w-3xl mx-auto">
                "{current.quote}"
              </p>
              <div className="flex flex-col items-center gap-2">
                {current.imageUrl && (
                  <img
                    src={current.imageUrl}
                    alt={current.coupleNames}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[hsl(38,55%,70%)] mb-3"
                  />
                )}
                <p className="font-serif text-xl text-rose-dark">{current.coupleNames}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground">
                  {current.location} · {current.weddingDate}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-center items-center gap-6 mt-12">
          <button
            onClick={() => setIndex((i) => (i - 1 + list.length) % list.length)}
            className="w-10 h-10 border border-border flex items-center justify-center hover:border-rose hover:text-rose transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {list.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === index ? "w-6 h-2 bg-rose" : "w-2 h-2 bg-border hover:bg-rose/50"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((i) => (i + 1) % list.length)}
            className="w-10 h-10 border border-border flex items-center justify-center hover:border-rose hover:text-rose transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Packages Preview ────────────────────────────────────────────────────────
function PackagesPreview() {
  const { data: packages } = useListPackages({ query: { queryKey: getListPackagesQueryKey() } });

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Investment</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4">Our Packages</h2>
          <div className="h-px w-20 bg-gold mx-auto mb-6" />
          <p className="font-sans text-muted-foreground max-w-md mx-auto">
            Each package is crafted to give you a flawless experience, no matter the scale of your celebration.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(packages ?? []).map((pkg, i) => (
            <AnimatedSection key={pkg.id} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative border p-8 flex flex-col h-full ${
                  pkg.popular
                    ? "border-rose bg-rose text-white shadow-xl"
                    : "border-card-border bg-card hover:border-rose/40"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold px-6 py-1">
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-foreground">Most Loved</span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`font-serif text-2xl mb-2 ${pkg.popular ? "text-white" : "text-foreground"}`}>
                    {pkg.name}
                  </h3>
                  <p className={`font-sans text-sm ${pkg.popular ? "text-white/70" : "text-muted-foreground"}`}>
                    {pkg.tagline}
                  </p>
                </div>
                <div className={`text-4xl font-serif mb-2 ${pkg.popular ? "text-white" : "text-foreground"}`}>
                  ${pkg.price.toLocaleString()}
                </div>
                <p className={`font-sans text-xs mb-8 ${pkg.popular ? "text-white/60" : "text-muted-foreground"}`}>
                  Starting price
                </p>
                <ul className="space-y-3 mb-8 flex-1">
                  {(pkg.features as string[]).slice(0, 5).map((feat: string) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check size={14} className={`mt-0.5 shrink-0 ${pkg.popular ? "text-white/80" : "text-rose"}`} />
                      <span className={`font-sans text-sm ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3 font-sans text-sm tracking-[0.15em] uppercase transition-all duration-300 ${
                      pkg.popular
                        ? "bg-white text-rose hover:bg-white/90"
                        : "border border-rose text-rose hover:bg-rose hover:text-white"
                    }`}
                  >
                    Select Package
                  </motion.button>
                </Link>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-10">
          <Link href="/packages">
            <span className="font-sans text-sm text-muted-foreground hover:text-rose transition-colors tracking-wide cursor-pointer flex items-center gap-2 justify-center">
              Compare all packages <ArrowRight size={14} />
            </span>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Blog Preview ─────────────────────────────────────────────────────────────
function BlogPreview() {
  const { data: posts } = useListBlogPosts({ query: { queryKey: getListBlogPostsQueryKey() } });
  const preview = posts?.slice(0, 3) ?? [];

  return (
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Inspiration</p>
          <h2 className="font-serif text-5xl md:text-6xl text-foreground mb-4">The Eternelle Journal</h2>
          <div className="h-px w-20 bg-gold mx-auto" />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {preview.map((post, i) => (
            <AnimatedSection key={post.id} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group cursor-pointer"
              >
                <Link href={`/blog/${post.id}`}>
                  <div className="overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                    {post.imageUrl && (
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        loading="lazy"
                      />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-sans text-xs tracking-[0.2em] uppercase text-rose">{post.category}</span>
                      <span className="text-muted-foreground text-xs">·</span>
                      <span className="font-sans text-xs text-muted-foreground">{post.readingTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-rose transition-colors">{post.title}</h3>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
                  </div>
                </Link>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link href="/blog">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-4 border border-rose text-rose font-sans text-sm tracking-[0.2em] uppercase hover:bg-rose hover:text-white transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Read the Journal <ArrowRight size={14} />
            </motion.button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="relative py-32 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1400&q=80"
        alt="Wedding"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" />
      <AnimatedSection className="relative z-10 text-center text-white max-w-3xl mx-auto px-6">
        <p className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-6">Your Day Awaits</p>
        <h2 className="font-serif text-5xl md:text-6xl leading-snug mb-6">
          Ready to Begin<br /><em className="italic font-light">Your Story?</em>
        </h2>
        <div className="h-px w-16 bg-[hsl(38,55%,65%)] mx-auto mb-8" />
        <p className="font-sans text-white/70 mb-10 leading-relaxed max-w-xl mx-auto">
          Schedule a complimentary consultation with one of our planners and take the first step toward the wedding of your dreams.
        </p>
        <Link href="/contact">
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "hsl(340,40%,62%)", borderColor: "hsl(340,40%,62%)" }}
            whileTap={{ scale: 0.97 }}
            className="px-12 py-4 border border-white/80 text-white font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300"
          >
            Book a Consultation
          </motion.button>
        </Link>
      </AnimatedSection>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <StatsSection />
      <ServicesPreview />
      <GalleryPreview />
      <TestimonialsSection />
      <PackagesPreview />
      <BlogPreview />
      <CTABanner />
    </div>
  );
}
