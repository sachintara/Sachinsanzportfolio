import { Router, type Request, type Response } from "express";
import { db, portfolioSettings } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// ── GET /api/projects/config ─────────────────────────────────────────────────
// Public endpoint: returns saved project order + field overrides.
// Falls back gracefully — if nothing is saved, returns nulls and the
// frontend uses its default hardcoded order.
router.get("/projects/config", async (_req: Request, res: Response) => {
  try {
    const [orderRow, overridesRow] = await Promise.all([
      db.select().from(portfolioSettings).where(eq(portfolioSettings.key, "project_order")),
      db.select().from(portfolioSettings).where(eq(portfolioSettings.key, "project_overrides")),
    ]);
    res.json({
      ok: true,
      order: orderRow[0]?.value ?? null,
      overrides: overridesRow[0]?.value ?? {},
    });
  } catch {
    // Return safe defaults on DB error so the portfolio always loads
    res.json({ ok: true, order: null, overrides: {} });
  }
});

export default router;
