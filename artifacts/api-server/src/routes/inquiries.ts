import { Router } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { CreateInquiryBody } from "@workspace/api-zod";

const router = Router();

router.post("/inquiries", async (req, res) => {
  const parsed = CreateInquiryBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation error", details: parsed.error });
    return;
  }
  const data = parsed.data;
  const [inquiry] = await db
    .insert(inquiriesTable)
    .values({
      name: data.name,
      email: data.email,
      phone: data.phone,
      weddingDate: data.weddingDate,
      guestCount: data.guestCount,
      packageId: data.packageId,
      message: data.message,
      venue: data.venue,
      status: "new",
    })
    .returning();
  res.status(201).json({
    ...inquiry,
    createdAt: inquiry.createdAt.toISOString(),
  });
});

export default router;
