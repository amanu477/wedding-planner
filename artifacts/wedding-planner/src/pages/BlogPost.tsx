import { motion } from "framer-motion";
import { useRoute, Link } from "wouter";
import { useGetBlogPost, getGetBlogPostQueryKey } from "@workspace/api-client-react";
import { Clock, ArrowLeft, Calendar } from "lucide-react";

export default function BlogPost() {
  const [, params] = useRoute("/blog/:id");
  const id = parseInt(params?.id ?? "0");
  const { data: post, isLoading } = useGetBlogPost(id, { query: { queryKey: getGetBlogPostQueryKey(id), enabled: !!id } });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-rose border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="font-sans text-sm text-muted-foreground">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <p className="font-serif text-3xl text-foreground/40 mb-6">Article not found.</p>
          <Link href="/blog">
            <span className="font-sans text-sm text-rose hover:underline cursor-pointer">Return to Journal</span>
          </Link>
        </div>
      </div>
    );
  }

  const date = new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero image */}
      {post.imageUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative h-64 md:h-[500px] overflow-hidden"
        >
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </motion.div>
      )}

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link href="/blog">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-rose transition-colors cursor-pointer mb-10"
          >
            <ArrowLeft size={14} /> Back to Journal
          </motion.div>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Meta */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-rose">{post.category}</span>
            <span className="text-muted-foreground text-xs">·</span>
            <span className="font-sans text-xs text-muted-foreground flex items-center gap-1.5">
              <Calendar size={10} /> {date}
            </span>
            <span className="text-muted-foreground text-xs">·</span>
            <span className="font-sans text-xs text-muted-foreground flex items-center gap-1.5">
              <Clock size={10} /> {post.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl text-foreground leading-tight mb-6">{post.title}</h1>
          <div className="h-px w-16 bg-gold mb-8" />
          <p className="font-serif text-xl text-muted-foreground italic leading-relaxed mb-10">{post.excerpt}</p>

          {post.content && (
            <div className="prose prose-lg max-w-none font-sans text-foreground/80 leading-relaxed">
              {post.content.split("\n\n").map((para, i) => (
                <p key={i} className="mb-6 leading-relaxed">{para}</p>
              ))}
            </div>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 p-10 bg-blush text-center"
        >
          <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Ready to Begin?</p>
          <h3 className="font-serif text-3xl text-foreground mb-4">Plan Your Perfect Wedding</h3>
          <div className="h-px w-12 bg-gold mx-auto mb-6" />
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-10 py-3 border border-rose text-rose font-sans text-sm tracking-[0.2em] uppercase hover:bg-rose hover:text-white transition-all duration-300"
            >
              Book a Consultation
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
