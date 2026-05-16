import { Router } from "express";
import { db } from "@workspace/db";
import { exitQuestionnaireSubmissionsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/submissions", async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(exitQuestionnaireSubmissionsTable)
      .orderBy(desc(exitQuestionnaireSubmissionsTable.createdAt))
      .limit(200);

    const baseCount = rows.filter((r) => r.variant === "base").length;
    const morphingCount = rows.filter((r) => r.variant === "morphing").length;

    res.json({
      submissions: rows.map((r) => ({
        id: r.id,
        variant: r.variant,
        answers: r.answers,
        createdAt: r.createdAt.toISOString(),
      })),
      total: rows.length,
      baseCount,
      morphingCount,
    });
  } catch (err) {
    req.log?.error?.({ err }, "Failed to fetch admin submissions");
    res.status(500).json({ error: "Failed to fetch submissions" });
  }
});

export default router;
