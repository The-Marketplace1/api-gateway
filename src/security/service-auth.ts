import type { ClientRequest } from "node:http";
import type { Request } from "express";
import { env } from "../config/env.js";

export function applyServiceAuthentication(proxyReq: ClientRequest, req: Request): void {
  const token = env.INTERNAL_SERVICE_TOKEN;
  if (!token || token.length < 32) {
    throw new Error("Gateway service authentication is not configured");
  }
  proxyReq.setHeader("X-Service-Auth", token);
  proxyReq.setHeader("X-Request-ID", req.requestId ?? req.headers["x-request-id"] ?? "");
  proxyReq.setHeader("X-Platform", env.PLATFORM_NAME);
  proxyReq.setHeader("X-Gateway-Service", env.SERVICE_NAME);
  if (req.headers.traceparent) proxyReq.setHeader("traceparent", req.headers.traceparent);
  if (req.headers["idempotency-key"]) proxyReq.setHeader("Idempotency-Key", req.headers["idempotency-key"]);
}
