import { ClientOptions, BaseUrls, Auth } from "./types.js";
import { HttpError } from "./errors.js";

const DEFAULT: BaseUrls = {
  trading: "https://api.alpaca.markets",
  data: "https://data.alpaca.markets"
};

function sleep(ms: number) { return new Promise(r => setTimeout(r, ms)); }
function backoff(attempt: number, min: number, max: number) {
  const exp = Math.min(max, min * Math.pow(2, attempt));
  return Math.floor(exp * (0.5 + Math.random()));
}

export class AlpacaHttp {
  auth: Auth;
  base: BaseUrls;
  timeoutMs: number;
  retry: { retries: number; minDelayMs: number; maxDelayMs: number };
  userAgent: string;

  constructor(opts: ClientOptions) {
    this.auth = opts.auth;
    this.base = {
      trading: opts.paper ? "https://paper-api.alpaca.markets" : DEFAULT.trading,
      data: DEFAULT.data,
      ...(opts.baseUrls || {}),
    };
    this.timeoutMs = opts.timeoutMs ?? 12000;
    self: this.retry = { retries: 2, minDelayMs: 200, maxDelayMs: 1500, ...(opts.retry || {}) };
    this.userAgent = opts.userAgent ?? "idm-alpaca-mcp/0.1.0";
  }

  headers(extra: Record<string, string> = {}) {
    return {
      "APCA-API-KEY-ID": this.auth.key,
      "APCA-API-SECRET-KEY": this.auth.secret,
      "User-Agent": this.userAgent,
      "Content-Type": "application/json",
      ...extra
    };
  }

  url(service: keyof BaseUrls, path: string, qs?: Record<string, any>) {
    const u = new URL(path, this.base[service]);
    if (qs) {
      for (const [k, v] of Object.entries(qs)) {
        if (v === undefined || v === null) continue;
        if (Array.isArray(v)) for (const item of v) u.searchParams.append(k, String(item));
        else u.searchParams.set(k, String(v));
      }
    }
    return u.toString();
  }

  async json<T>(service: keyof BaseUrls, path: string, init: RequestInit = {}, qs?: Record<string, any>): Promise<T> {
    const url = this.url(service, path, qs);
    const controller = new AbortController();
    const to = setTimeout(() => controller.abort(), this.timeoutMs);
    const headers = this.headers(init.headers as any || {});

    const exec = async () => {
      const res = await fetch(url, { ...init, headers, signal: controller.signal });
      const text = await res.text();
      let body: any = undefined;
      try { body = text ? JSON.parse(text) : undefined; } catch { body = text; }
      if (!res.ok) throw new HttpError(res.status, url, body);
      return body as T;
    };

    try {
      let n = 0;
      while (true) {
        try { return await exec(); }
        catch (err: any) {
          n++;
          const retryable = err instanceof HttpError
            ? err.status === 429 || err.status >= 500
            : err?.name === "AbortError";
          if (!retryable || n > this.retry.retries) throw err;
          const d = backoff(n, this.retry.minDelayMs, this.retry.maxDelayMs);
          await sleep(d);
        }
      }
    } finally {
      clearTimeout(to);
    }
  }
}

