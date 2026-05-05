import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useListGallery, getListGalleryQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { X } from "lucide-react";

const categories = ["All", "ceremony", "reception", "details", "venue", "portraits"];

const heroBg = "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80";

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<null | { imageUrl: string; caption: string; coupleNames?: string; weddingDate?: string }>(null);

  const params = active !== "All" ? { category: active } : {};
  const { data: gallery, isLoading } = useListGallery({
    query: { queryKey: getListGalleryQueryKey(active !== "All" ? { category: active } : undefined) },
    ...(active !== "All" ? { params: { category: active } } : {}),
  } as Parameters<typeof useListGallery>[0]);

  const filtered = active !== "All" ? (gallery ?? []).filter(g => g.category === active) : (gallery ?? []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Gallery" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Our Portfolio</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">Gallery</motion.h1>
        </div>
      </div>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          {/* Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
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

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              <AnimatePresence>
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    onClick={() => setLightbox(item)}
                    className="relative overflow-hidden group cursor-pointer"
                    style={{ aspectRatio: "3/4" }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                      <p className="font-serif text-lg">{item.coupleNames}</p>
                      <p className="font-sans text-xs tracking-widest uppercase text-white/70 capitalize">{item.category} · {item.weddingDate}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <img src={lightbox.imageUrl} alt={lightbox.caption} className="w-full max-h-[80vh] object-contain" />
              <div className="mt-4 text-center">
                <p className="font-serif text-xl text-white">{lightbox.coupleNames}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-white/50">{lightbox.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
