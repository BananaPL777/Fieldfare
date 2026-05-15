import { Router } from "express";
import { CreateOrderBody } from "@workspace/api-zod";
import { randomUUID } from "crypto";

const router = Router();

router.post("/", (req, res) => {
  const parseResult = CreateOrderBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid order data" });
    return;
  }

  // Mockup only — no real gateway, just return a confirmation
  const orderId = `FF-${Date.now()}-${randomUUID().slice(0, 6).toUpperCase()}`;

  res.status(201).json({
    orderId,
    success: true,
    message: "Your order is confirmed. Fieldfare is on its way.",
  });
});

export default router;
