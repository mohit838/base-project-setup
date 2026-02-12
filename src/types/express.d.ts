import type { Request } from "express";

type AccessPayload = {
  sub: string;
  email: string;
  tenantId: string | null;
  name?: string;
};

declare global {
  namespace Express {
    interface Request {
      user?: AccessPayload;
      requestId?: string;
    }
  }
}

export type AugmentedRequest = Request;
