export function validOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) return false;
  const proto =
    request.headers.get("x-forwarded-proto")?.split(",")[0].trim() ||
    (origin.startsWith("https://") ? "https" : "http");
  if (origin === `${proto}://${host}`) return true;
  const appOrigin = process.env.APP_ORIGIN?.trim().replace(/\/$/, "");
  return Boolean(appOrigin && origin === appOrigin);
}
