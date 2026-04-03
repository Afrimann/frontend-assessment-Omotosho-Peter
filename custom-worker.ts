// @ts-expect-error OpenNext build output is generated at build time.
import handler from "./.open-next/worker.js";

interface CloudflareEnv {}

interface WorkerContext {
  waitUntil: (promise: Promise<unknown>) => void;
}

const shouldCacheListing = (request: Request) => {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  const url = new URL(request.url);
  return url.pathname === "/";
};

export default {
  async fetch(request: Request, env: CloudflareEnv, ctx: WorkerContext) {
    if (!shouldCacheListing(request)) {
      return handler.fetch(request, env, ctx);
    }

    const isHead = request.method === "HEAD";
    const requestForCache = isHead
      ? new Request(request.url, { method: "GET" })
      : request;
    const cache = (caches as unknown as { default: Cache }).default;
    const cacheKey = new Request(requestForCache.url, requestForCache);
    const cached = await cache.match(cacheKey);

    if (cached) {
      const hit = new Response(isHead ? null : cached.body, cached);
      hit.headers.set("x-cache-status", "HIT");
      return hit;
    }

    const response = await handler.fetch(requestForCache, env, ctx);
    const miss = new Response(response.body, response);
    miss.headers.set("x-cache-status", "MISS");

    if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
      miss.headers.set("Cache-Control", "public, max-age=60");
      ctx.waitUntil(cache.put(cacheKey, miss.clone()));
    }

    if (isHead) {
      return new Response(null, {
        status: miss.status,
        statusText: miss.statusText,
        headers: miss.headers,
      });
    }

    return miss;
  },
};
