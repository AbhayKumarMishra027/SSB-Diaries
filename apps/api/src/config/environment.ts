export interface ApiEnvironment {
  port: number;
  webOrigin: string;
  databaseUrl: string;
}

export function parseDatabaseUrl(
  value: string | undefined,
  key: "DATABASE_URL" | "DIRECT_URL",
): string {
  const url = URL.parse(value ?? "");
  const expectsPool = key === "DATABASE_URL";
  const isPooled = url?.hostname.split(".")[0]?.endsWith("-pooler");
  if (
    !url ||
    !["postgresql:", "postgres:"].includes(url.protocol) ||
    !url.hostname ||
    !url.username ||
    !url.password ||
    url.pathname.length < 2 ||
    isPooled !== expectsPool
  ) {
    const kind = expectsPool ? "pooled" : "direct";
    throw new Error(`${key} must be a valid ${kind} PostgreSQL URL.`);
  }
  return url.href;
}

export function parseEnvironment(env: NodeJS.ProcessEnv): ApiEnvironment {
  const port = Number(env.PORT ?? "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  const webOrigin = env.WEB_ORIGIN ?? "http://localhost:3000";
  const origin = URL.parse(webOrigin);
  if (origin?.origin !== webOrigin || !/^https?:\/\//.test(webOrigin)) {
    throw new Error(
      "WEB_ORIGIN must be an HTTP or HTTPS origin without a trailing slash.",
    );
  }

  return {
    port,
    webOrigin,
    databaseUrl: parseDatabaseUrl(env.DATABASE_URL, "DATABASE_URL"),
  };
}
