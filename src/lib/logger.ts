export type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

export interface ErrorTraceMeta {
  traceId?: string;
  path?: string;
  method?: string;
  userId?: string;
  extra?: Record<string, unknown>;
}

interface ExtractedError {
  name?: string;
  message: string;
  code?: string;
  stack?: string;
  cause?: string;
}

export function generateTraceId(): string {
  return `gb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function extractErrorDetails(err: unknown): ExtractedError {
  if (err instanceof Error) {
    const anyErr = err as Error & { code?: unknown; cause?: unknown };
    return {
      name: err.name,
      message: err.message,
      code: anyErr.code !== undefined ? String(anyErr.code) : undefined,
      stack: err.stack,
      cause: anyErr.cause !== undefined ? String(anyErr.cause) : undefined,
    };
  }
  if (typeof err === "object" && err !== null) {
    try {
      return { message: JSON.stringify(err) };
    } catch {
      return { message: "[Unserializable Error Object]" };
    }
  }
  return { message: String(err) };
}

class AppLogger {
  private format(level: LogLevel, context: string, message: string, data?: unknown): string {
    const timestamp = new Date().toISOString();
    if (data === undefined || data === null) {
      return `[${timestamp}] [${level}] [${context}] ${message}`;
    }

    if (data instanceof Error) {
      const details = extractErrorDetails(data);
      return `[${timestamp}] [${level}] [${context}] ${message} | ${details.name || "Error"}${
        details.code ? ` (${details.code})` : ""
      }: ${details.message}${details.cause ? ` | Cause: ${details.cause}` : ""}${
        details.stack ? `\nStack: ${details.stack}` : ""
      }`;
    }

    if (typeof data === "object") {
      try {
        return `[${timestamp}] [${level}] [${context}] ${message} | ${JSON.stringify(data)}`;
      } catch {
        return `[${timestamp}] [${level}] [${context}] ${message} | [Unserializable Object]`;
      }
    }

    return `[${timestamp}] [${level}] [${context}] ${message} | ${String(data)}`;
  }

  info(context: string, message: string, data?: unknown): void {
    console.info(this.format("INFO", context, message, data));
  }

  warn(context: string, message: string, data?: unknown): void {
    console.warn(this.format("WARN", context, message, data));
  }

  error(context: string, message: string, error?: unknown): void {
    console.error(this.format("ERROR", context, message, error));
  }

  debug(context: string, message: string, data?: unknown): void {
    if (process.env.NODE_ENV !== "production") {
      console.debug(this.format("DEBUG", context, message, data));
    }
  }

  /**
   * Logs a structured runtime error with a unique traceId for correlation.
   */
  traceError(
    context: string,
    message: string,
    error: unknown,
    meta?: ErrorTraceMeta
  ): string {
    const traceId = meta?.traceId || generateTraceId();
    const details = extractErrorDetails(error);
    const timestamp = new Date().toISOString();

    const metaSummary = {
      traceId,
      ...(meta?.method ? { method: meta.method } : {}),
      ...(meta?.path ? { path: meta.path } : {}),
      ...(meta?.userId ? { userId: meta.userId } : {}),
      ...(details.code ? { code: details.code } : {}),
      ...(meta?.extra ? meta.extra : {}),
    };

    console.error(
      `[${timestamp}] [ERROR] [${context}] [${traceId}] ${message} | ${
        details.name || "Error"
      }: ${details.message} | Meta: ${JSON.stringify(metaSummary)}${
        details.stack ? `\nStack: ${details.stack}` : ""
      }`
    );

    return traceId;
  }
}

export const logger = new AppLogger();
export default logger;
