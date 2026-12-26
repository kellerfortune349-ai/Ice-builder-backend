import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { join } from "node:path";
import { healthRoutes } from "./routes/health.js";

const app = Fastify({
  logger: {
    level: process.env.NODE_ENV === "production" ? "info" : "debug"
  },
  bodyLimit: 1_048_576
});

await app.register(healthRoutes);

await app.register(fastifyStatic, {
  root: join(process.cwd(), "web"),
  prefix: "/"
});

const port = Number.parseInt(process.env.PORT ?? "3000", 10);

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error("PORT must be a valid TCP port between 1 and 65535.");
}

try {
  await app.listen({
    port,
    host: "0.0.0.0"
  });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
