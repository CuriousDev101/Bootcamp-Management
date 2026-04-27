import AuditLog from "../models/auditLog.model.js";
import type { Request, Response, NextFunction } from "express";
import logger from "../utils/logger.js";

export const logAction = (req: Request, res: Response, next: NextFunction) => {
  const entityId = req.params.id as string;
  if (req.user && req.method !== "GET") {
    res.on("finish", async () => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        try {
          await AuditLog.create({
            user: req?.user!._id,
            action: req.method,
            path: req.originalUrl,
            entityId: entityId,
          });
        } catch (err) {
          logger.error("Audit Log Error:", err)
        }
      }
    });
  }
  next();
};
