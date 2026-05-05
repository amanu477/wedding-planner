import { Router } from "express";
import { db, galleryTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/gallery", async (req, res) => {
  const { category } = req.query as { category?: string };
  const items = category
    ? await db.select().from(galleryTable).where(eq(galleryTable.category, category))
    : await db.select().from(galleryTable);
  res.json(items);
});

export default router;
