import { randomUUID } from "node:crypto";

import type { NextFunction, Request, Response } from "express";

// Attach a request id for correlating logs and DB audit records.
export function requestId(req: Request, res: Response, next: NextFunction) {
  const incoming = req.header("x-request-id");
  const id = incoming && incoming.trim().length > 0 ? incoming : randomUUID();

  req.requestId = id;
  res.setHeader("X-Request-Id", id);

  next();
}
