import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const testimonialsTable = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  coupleNames: text("couple_names").notNull(),
  weddingDate: text("wedding_date").notNull(),
  quote: text("quote").notNull(),
  rating: integer("rating").notNull().default(5),
  imageUrl: text("image_url"),
  location: text("location").notNull(),
});

export const insertTestimonialSchema = createInsertSchema(testimonialsTable).omit({ id: true });
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonialsTable.$inferSelect;
