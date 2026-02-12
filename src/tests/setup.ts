import { beforeAll } from "vitest";

beforeAll(() => {
  // Setup logic if needed, e.g., mocking DB
  process.env.NODE_ENV = "test";
  process.env.APP_PROFILE = "test";
});
