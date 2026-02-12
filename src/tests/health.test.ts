import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "../app.js";

const app = createApp();

describe("Health Route", () => {
  it("should return 200 OK for /health", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      success: true,
      message: expect.any(String),
      meta: null,
      data: {
        status: "healthy",
        timestamp: expect.any(String)
      }
    });
  });

  it("should return 404 for unknown routes", async () => {
    const res = await request(app).get("/non-existent-route");
    expect(res.status).toBe(404);
  });
});
