import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useListBlogPosts, getListBlogPostsQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, Clock } from "lucide-react";

const heroBg = "https://images.unsplash.com/photo-1490750967868-88df5691cc88?w=1400&q=80";
const categories = ["All", "Planning", "Florals", "Design", "Destinations", "Honeymoon"];

export default function Blog() {
  const [active, setActive] = useState("All");
  const { data: posts, isLoading } = useListBlogPosts({ query: { queryKey: getListBlogPostsQueryKey() } });

  const filtered = active === "All" ? (posts ?? []) : (posts ?? []).filter(p => p.category === active);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Journal" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Inspiration & Ideas</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">The Journal</motion.h1>
        </div>
      </div>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setActive(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`px-6 py-2 font-sans text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                  active === cat
                    ? "bg-rose text-white border border-rose"
                    : "border border-border text-muted-foreground hover:border-rose hover:text-rose"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </AnimatedSection>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-80 bg-muted animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((post, i) => (
                <AnimatedSection key={post.id} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="group cursor-pointer flex flex-col"
                  >
                    <Link href={`/blog/${post.id}`}>
                      {post.imageUrl && (
                        <div className="overflow-hidden mb-5" style={{ aspectRatio: "4/3" }}>
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="font-sans text-xs tracking-[0.2em] uppercase text-rose">{post.category}</span>
                        <span className="text-muted-foreground text-xs">·</span>
                        <span className="font-sans text-xs text-muted-foreground flex items-center gap-1">
                          <Clock size={10} /> {post.readingTimeMinutes} min read
                        </span>
                      </div>
                      <h3 className="font-serif text-xl text-foreground mb-3 group-hover:text-rose transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                      <div className="flex items-center gap-2 font-sans text-xs tracking-wide text-rose group-hover:gap-4 transition-all duration-300">
                        Read Article <ArrowRight size={12} />
                      </div>
                    </Link>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          )}

          {filtered.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="font-serif text-2xl text-foreground/40">No articles in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
