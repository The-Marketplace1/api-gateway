import { describe, expect, it, vi } from "vitest";
import { applyServiceAuthentication } from "../src/security/service-auth.js";

vi.mock("../src/config/env.js", () => ({ env: { INTERNAL_SERVICE_TOKEN: "internal-service-token-that-is-long-enough", PLATFORM_NAME: "Marketplace", SERVICE_NAME: "api-gateway" } }));

describe("gateway service authentication", () => {
  it("always sends configured internal service credentials upstream", () => {
    const proxy = { setHeader: vi.fn() } as never;
    applyServiceAuthentication(proxy, { headers: {}, requestId: "req-1" } as never);
    expect(proxy.setHeader).toHaveBeenCalledWith("X-Service-Auth", "internal-service-token-that-is-long-enough");
  });
});
