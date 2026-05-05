import { Router } from "express";
import { db, blogPostsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/blog", async (req, res) => {
  const posts = await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.publishedAt));
  res.json(
    posts.map((p) => ({
      ...p,
      publishedAt: p.publishedAt.toISOString(),
    }))
  );
});

router.get("/blog/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.id, id));
  if (!post) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...post, publishedAt: post.publishedAt.toISOString() });
});

export default router;
