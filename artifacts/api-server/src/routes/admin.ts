import { Router, type Request, type Response, type NextFunction } from "express";
import { db, portfolioSettings } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// ── Auth middleware ──────────────────────────────────────────────────────────
function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if ((req as any).signedCookies?.admin_session === "true") {
    next();
  } else {
    res.status(401).json({ ok: false, message: "Unauthorized" });
  }
}

// ── POST /api/admin/login ────────────────────────────────────────────────────
router.post("/admin/login", (req: Request, res: Response) => {
  const { password } = req.body as { password?: string };
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword) {
    res.status(503).json({ ok: false, message: "ADMIN_PASSWORD secret is not configured. Add it in Replit Secrets." });
    return;
  }
  if (!password || password !== adminPassword) {
    res.status(401).json({ ok: false, message: "Incorrect password." });
    return;
  }

  res.cookie("admin_session", "true", {
    signed: true,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 30, // 30 days
  });

  res.json({ ok: true });
});

// ── POST /api/admin/logout ───────────────────────────────────────────────────
router.post("/admin/logout", (_req: Request, res: Response) => {
  res.clearCookie("admin_session");
  res.json({ ok: true });
});

// ── GET /api/admin/me ────────────────────────────────────────────────────────
router.get("/admin/me", requireAdmin, (_req: Request, res: Response) => {
  res.json({ ok: true, admin: true });
});

// ── GET /api/admin/project-order ─────────────────────────────────────────────
router.get("/admin/project-order", requireAdmin, async (_req: Request, res: Response) => {
  try {
    const rows = await db.select().from(portfolioSettings).where(eq(portfolioSettings.key, "project_order"));
    res.json({ ok: true, order: rows[0]?.value ?? null });
  } catch {
    res.status(500).json({ ok: false, message: "Failed to load order." });
  }
});

// ── PUT /api/admin/project-order ─────────────────────────────────────────────
router.put("/admin/project-order", requireAdmin, async (req: Request, res: Response) => {
  const { order } = req.body as { order?: unknown };
  if (!Array.isArray(order)) {
    res.status(400).json({ ok: false, message: "order must be an array of project IDs." });
    return;
  }
  try {
    await db
      .insert(portfolioSettings)
      .values({ key: "project_order", value: order })
      .onConflictDoUpdate({
        target: portfolioSettings.key,
        set: { value: order, updatedAt: new Date() },
      });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ ok: false, message: "Failed to save order." });
  }
});

// ── GET /api/admin/overrides ─────────────────────────────────────────────────
router.get("/admin/overrides", requireAdmin, async (_req: Request, res: Response) => {
  try {
    const rows = await db.select().from(portfolioSettings).where(eq(portfolioSettings.key, "project_overrides"));
    res.json({ ok: true, overrides: rows[0]?.value ?? {} });
  } catch {
    res.status(500).json({ ok: false, message: "Failed to load overrides." });
  }
});

// ── PUT /api/admin/overrides ─────────────────────────────────────────────────
router.put("/admin/overrides", requireAdmin, async (req: Request, res: Response) => {
  const { overrides } = req.body as { overrides?: unknown };
  if (!overrides || typeof overrides !== "object" || Array.isArray(overrides)) {
    res.status(400).json({ ok: false, message: "overrides must be an object." });
    return;
  }
  try {
    await db
      .insert(portfolioSettings)
      .values({ key: "project_overrides", value: overrides })
      .onConflictDoUpdate({
        target: portfolioSettings.key,
        set: { value: overrides, updatedAt: new Date() },
      });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ ok: false, message: "Failed to save overrides." });
  }
});

export default router;
