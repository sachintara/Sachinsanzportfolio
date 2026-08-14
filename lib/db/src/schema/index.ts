import { pgTable, text, jsonb, timestamp } from "drizzle-orm/pg-core";

export const portfolioSettings = pgTable("portfolio_settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type PortfolioSetting = typeof portfolioSettings.$inferSelect;
export type InsertPortfolioSetting = typeof portfolioSettings.$inferInsert;
