import express from "express"
import cors from "cors";
import morgan from "morgan";
import swaggerJSDoc from "swagger-jsdoc";
import { apiReference } from "@scalar/express-api-reference";
import "dotenv/config";

import { errorHandler } from "./middlewares/error.middleware.js";
import { logAction } from "./middlewares/audit.middleware.js";

import logger from "./utils/logger.js";
import validateEnv from "./utils/validateEnv.js";

import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import divisionRouter from "./routes/division.route.js";
import bootcampRouter from "./routes/bootcamp.route.js";
import sessionRouter from "./routes/session.route.js";
import taskRouter from "./routes/task.route.js";
import resourceRouter from "./routes/resource.route.js";
import groupRouter from "./routes/group.route.js";
import notificationRouter from "./routes/notification.route.js";
import attendanceRouter from "./routes/attendance.route.js";
import enrollmentRouter from "./routes/enrollment.route.js";
import feedbackRouter from "./routes/feedback.route.js";
import submissionRouter from "./routes/submission.route.js";
import reportRouter from "./routes/report.route.js";

const app: express.Application = express();

validateEnv();

app.use(express.json());

app.use(cors());

app.use(
  morgan("combined", {
    stream: { write: (message) => logger.info(message.trim()) },
  })
);

app.use(express.urlencoded({ extended: true }));

const openApiSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Bootcamp Management API",
      version: "1.0.0",
      description: "API for managing bootcamp CSEC divisions",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Localhost",
      },
    ],
    security: [{
      bearerAuth: []
    }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "bearer",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
})

app.use("/reference", apiReference({
  sources: [{ spec: { content: openApiSpec } }]
}));

app.get("/health", (_req, res) => {
  res.send("OK");
});

app.use("/api", logAction);

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/divisions", divisionRouter);
app.use("/api/bootcamps", bootcampRouter);
app.use("/api/sessions", sessionRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/resources", resourceRouter);
app.use("/api/groups", groupRouter);
app.use("/api/notifications", notificationRouter);
app.use("/api/attendance", attendanceRouter);
app.use("/api/enrollments", enrollmentRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/submissions", submissionRouter);
app.use("/api/reports", reportRouter);

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.originalUrl} not found on this server`,
  });
});

app.use(errorHandler);

export default app;
