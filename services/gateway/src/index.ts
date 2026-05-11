import cors from "@fastify/cors";
import Fastify, { type FastifyRequest } from "fastify";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });

function tenantFromRequest(request: FastifyRequest): string | undefined {
  const h = request.headers["x-agriden-tenant-id"];
  if (typeof h === "string") return h;
  return undefined;
}

app.addHook("onRequest", async (request, reply) => {
  const path = request.url.split("?")[0];
  if (path === "/health" || path.startsWith("/health/")) return;
  const tenantId = tenantFromRequest(request);
  if (!tenantId) {
    return reply.code(403).send({
      code: "TENANT_REQUIRED",
      message:
        "x-agriden-tenant-id is required on API calls (farm isolation §4).",
    });
  }
  request.headers["x-tenant-context"] = tenantId;
});

app.get("/health", async () => ({
  ok: true,
  service: "agriden-gateway",
}));

app.get("/v1/context", async (request) => ({
  tenantId: tenantFromRequest(request),
}));

const port = Number(process.env.PORT) || 4000;

try {
  await app.listen({ port, host: "0.0.0.0" });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
