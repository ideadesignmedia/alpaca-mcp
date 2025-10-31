export type Retry = { retries: number; minDelayMs?: number; maxDelayMs?: number };
export type BaseUrls = { trading: string; data: string };
export type Auth = { key: string; secret: string };
export type ClientOptions = {
  auth: Auth;
  paper: boolean;
  retry?: Retry;
  timeoutMs?: number;
  userAgent?: string;
  baseUrls?: Partial<BaseUrls>;
};

