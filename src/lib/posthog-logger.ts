import "server-only";
import { SeverityNumber, type AnyValueMap, type Logger } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

// Dedicated logger for PostHog Logs. Only lines emitted through `logEvent` are exported;
// the app's existing console output and loggers are not routed here.
let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let warned = false;

function getLogger(): Logger | null {
  if (logger) return logger;
  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.POSTHOG_INGEST_HOST;
  const missing = !token ? "NEXT_PUBLIC_POSTHOG_KEY" : !host ? "POSTHOG_INGEST_HOST" : null;
  if (missing) {
    if (process.env.NODE_ENV !== "production" && !warned) {
      warned = true;
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return null;
  }
  // Construction is synchronous and does no network I/O, so it never delays serving.
  provider = new LoggerProvider({
    resource: resourceFromAttributes({
      "service.name": "freelance-site",
      "deployment.environment.name": process.env.NODE_ENV ?? "development",
    }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host!.replace(/\/+$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeoutMillis: 2000,
        }),
      }),
    ],
  });
  // Take the logger from our own provider, not the global `logs` API.
  logger = provider.getLogger("freelance-site");
  return logger;
}

type Level = "info" | "warn" | "error";

const SEVERITY: Record<Level, SeverityNumber> = {
  info: SeverityNumber.INFO,
  warn: SeverityNumber.WARN,
  error: SeverityNumber.ERROR,
};

/** Emit one structured log line to PostHog Logs. Never throws. Do not pass secrets or user data. */
export function logEvent(level: Level, body: string, attributes: AnyValueMap = {}): void {
  try {
    getLogger()?.emit({
      body,
      severityNumber: SEVERITY[level],
      severityText: level.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never affect the app's own work.
  }
}

/** Flush buffered lines. Call from `after()` in route handlers so the response is not delayed. */
export async function flushLogs(): Promise<void> {
  try {
    await provider?.forceFlush();
  } catch {
    // Delivery failures are ignored.
  }
}
