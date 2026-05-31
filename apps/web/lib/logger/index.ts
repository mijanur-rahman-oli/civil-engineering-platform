import pino from "pino";

function buildLogger() {
  if (process.env.NODE_ENV !== "production") {
    // Import pino-pretty synchronously and pass as a stream.
    // This keeps logging inside the main thread — no worker spawning.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const pretty = require("pino-pretty");
    const stream = pretty({ colorize: true, sync: true });
    return pino(
      {
        level: process.env.LOG_LEVEL ?? "info",
        redact: [
          "body.password",
          "body.passwordHash",
          "headers.authorization",
          "headers.cookie",
        ],
      },
      stream
    );
  }

  // Production: structured JSON for log aggregators (Datadog, CloudWatch)
  return pino({
    level: process.env.LOG_LEVEL ?? "info",
    formatters: {
      level: (label) => ({ severity: label.toUpperCase() }),
    },
    redact: [
      "body.password",
      "body.passwordHash",
      "headers.authorization",
      "headers.cookie",
    ],
  });
}

export const logger = buildLogger();
