import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCreateInquiry, useListPackages, getListPackagesQueryKey } from "@workspace/api-client-react";
import AnimatedSection from "@/components/AnimatedSection";
import { Check, MapPin, Phone, Mail, Clock } from "lucide-react";

const heroBg = "https://images.unsplash.com/photo-1538648759472-7251a5bf5086?w=1400&q=80";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", weddingDate: "",
    guestCount: "", packageId: "", venue: "", message: "",
  });

  const { data: packages } = useListPackages({ query: { queryKey: getListPackagesQueryKey() } });
  const createInquiry = useCreateInquiry();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.weddingDate || !form.message) return;
    await createInquiry.mutateAsync({
      data: {
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        weddingDate: form.weddingDate,
        guestCount: form.guestCount ? parseInt(form.guestCount) : undefined,
        packageId: form.packageId ? parseInt(form.packageId) : undefined,
        venue: form.venue || undefined,
        message: form.message,
      },
    });
    setSubmitted(true);
  };

  const inputClass = "w-full bg-transparent border-b border-border focus:border-rose text-foreground placeholder:text-muted-foreground/50 text-sm font-sans py-3 outline-none transition-colors tracking-wide";

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-64 md:h-96 flex items-end overflow-hidden">
        <img src={heroBg} alt="Contact" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="font-sans text-xs tracking-[0.3em] uppercase text-white/60 mb-3">Get in Touch</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15 }}
            className="font-serif text-5xl md:text-7xl text-white">Begin Your Story</motion.h1>
        </div>
      </div>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Let's Connect</p>
                <h2 className="font-serif text-4xl text-foreground mb-6">We Would Love to Hear From You</h2>
                <div className="h-px w-16 bg-gold mb-8" />
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-12">
                  Every beautiful wedding begins with a single conversation. Share your vision with us and we will begin crafting something extraordinary together.
                </p>

                <div className="space-y-6">
                  {[
                    { Icon: MapPin, label: "Studio", value: "142 Rosewood Lane, San Francisco, CA" },
                    { Icon: Phone, label: "Phone", value: "+1 (415) 920 4500" },
                    { Icon: Mail, label: "Email", value: "hello@eternelle.co" },
                    { Icon: Clock, label: "Hours", value: "Mon – Fri, 9am – 6pm PST" },
                  ].map(({ Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-rose" />
                      </div>
                      <div>
                        <p className="font-sans text-xs tracking-[0.15em] uppercase text-muted-foreground mb-1">{label}</p>
                        <p className="font-serif text-base text-foreground">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center h-full py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-20 h-20 rounded-full bg-rose flex items-center justify-center mb-8"
                    >
                      <Check size={32} className="text-white" />
                    </motion.div>
                    <h3 className="font-serif text-4xl text-foreground mb-4">Thank You</h3>
                    <div className="h-px w-16 bg-gold mx-auto mb-6" />
                    <p className="font-sans text-muted-foreground max-w-md leading-relaxed">
                      Your inquiry has been received with excitement. One of our planners will be in touch within 24 hours to begin crafting your perfect day.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Full Name *</label>
                        <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className={inputClass} />
                      </div>
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Email Address *</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className={inputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Phone Number</label>
                        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000 0000" className={inputClass} />
                      </div>
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Wedding Date *</label>
                        <input name="weddingDate" type="date" value={form.weddingDate} onChange={handleChange} required className={inputClass} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Guest Count</label>
                        <input name="guestCount" type="number" value={form.guestCount} onChange={handleChange} placeholder="Approx. number of guests" className={inputClass} />
                      </div>
                      <div>
                        <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Package Interest</label>
                        <select name="packageId" value={form.packageId} onChange={handleChange} className={inputClass + " bg-background"}>
                          <option value="">Select a package</option>
                          {(packages ?? []).map(p => (
                            <option key={p.id} value={p.id}>{p.name} — from ${p.price.toLocaleString()}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Venue (if known)</label>
                      <input name="venue" value={form.venue} onChange={handleChange} placeholder="Venue name or location" className={inputClass} />
                    </div>

                    <div>
                      <label className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 block">Tell Us Your Vision *</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange} required rows={5}
                        placeholder="Share your dream, your style, your story..."
                        className={inputClass + " resize-none"}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={createInquiry.isPending}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-4 bg-rose text-white font-sans text-sm tracking-[0.25em] uppercase transition-all duration-300 hover:bg-[hsl(340,45%,55%)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {createInquiry.isPending ? "Sending..." : "Send Inquiry"}
                    </motion.button>

                    <p className="font-sans text-xs text-muted-foreground text-center">
                      We respond to all inquiries within 24 hours.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
