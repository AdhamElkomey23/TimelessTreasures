import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/collections", async (_req, res) => {
    try {
      const collections = await storage.getCollections();
      res.json(collections);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch collections" });
    }
  });

  app.get("/api/limited-editions", async (_req, res) => {
    try {
      const editions = await storage.getLimitedEditions();
      res.json(editions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch limited editions" });
    }
  });

  app.get("/api/boutiques", async (_req, res) => {
    try {
      const boutiques = await storage.getBoutiques();
      res.json(boutiques);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch boutiques" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
