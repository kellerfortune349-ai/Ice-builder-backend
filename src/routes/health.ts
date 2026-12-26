import type { FastifyPluginAsync } from "fastify";

export const healthRoutes: FastifyPluginAsync = async (app) => {
  app.get("/api/health", async () => ({
    status: "ok",
    service: "ice-builder-ai",
    stage: 1,
    timestamp: new Date().toISOString()
  }));
};
