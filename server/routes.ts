import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { insertNewsletterSchema, insertContactMessageSchema } from "@shared/schema";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription
  app.post("/api/newsletter", async (req, res) => {
    try {
      const data = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.createNewsletter(data);
      res.json({ success: true, subscription });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid input", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to subscribe to newsletter" });
      }
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const data = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(data);
      res.json({ success: true, message });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid input", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to send message" });
      }
    }
  });

  // Get token information
  app.get("/api/token-info", async (req, res) => {
    try {
      const tokenInfo = await storage.getTokenInfo();
      res.json(tokenInfo);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch token information" });
    }
  });

  // Get team members
  app.get("/api/team", async (req, res) => {
    try {
      const teamMembers = await storage.getTeamMembers();
      res.json(teamMembers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team members" });
    }
  });

  // Get roadmap items
  app.get("/api/roadmap", async (req, res) => {
    try {
      const roadmapItems = await storage.getRoadmapItems();
      res.json(roadmapItems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch roadmap items" });
    }
  });

  // Get community stats
  app.get("/api/community-stats", async (req, res) => {
    try {
      const stats = await storage.getCommunityStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch community stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
