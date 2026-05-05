import { Router } from "express";

const router = Router();

router.get("/stats", async (_req, res) => {
  res.json({
    weddingsPlanned: 487,
    yearsExperience: 12,
    happyCouples: 487,
    averageRating: 4.9,
    countriesServed: 23,
  });
});

export default router;
