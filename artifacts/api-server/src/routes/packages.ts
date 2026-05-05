import { Router } from "express";
import { db } from "@workspace/db";
import { packagesTable } from "@workspace/db";

const router = Router();

router.get("/packages", async (req, res) => {
  const packages = await db.select().from(packagesTable);
  res.json(
    packages.map((p) => ({
      ...p,
      features: Array.isArray(p.features) ? p.features : [],
    }))
  );
});

export default router;
