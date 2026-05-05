import { Router } from "express";
import { db, testimonialsTable } from "@workspace/db";

const router = Router();

router.get("/testimonials", async (req, res) => {
  const testimonials = await db.select().from(testimonialsTable);
  res.json(testimonials);
});

export default router;
