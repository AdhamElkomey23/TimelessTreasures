import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const watchCollections = pgTable("watch_collections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  keyFeature: text("key_feature").notNull(),
});

export const insertWatchCollectionSchema = createInsertSchema(watchCollections).omit({
  id: true,
});

export type InsertWatchCollection = z.infer<typeof insertWatchCollectionSchema>;
export type WatchCollection = typeof watchCollections.$inferSelect;

export const limitedEditions = pgTable("limited_editions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  editionNumber: text("edition_number").notNull(),
  totalPieces: integer("total_pieces").notNull(),
  curatorNote: text("curator_note").notNull(),
  imageUrl: text("image_url").notNull(),
  price: text("price").notNull(),
});

export const insertLimitedEditionSchema = createInsertSchema(limitedEditions).omit({
  id: true,
});

export type InsertLimitedEdition = z.infer<typeof insertLimitedEditionSchema>;
export type LimitedEdition = typeof limitedEditions.$inferSelect;

export const boutiques = pgTable("boutiques", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  phone: text("phone").notNull(),
  hours: text("hours").notNull(),
  imageUrl: text("image_url").notNull(),
  isFlagship: boolean("is_flagship").notNull().default(false),
});

export const insertBoutiqueSchema = createInsertSchema(boutiques).omit({
  id: true,
});

export type InsertBoutique = z.infer<typeof insertBoutiqueSchema>;
export type Boutique = typeof boutiques.$inferSelect;
