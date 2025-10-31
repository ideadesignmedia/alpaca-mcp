export class HttpError extends Error {
  status: number;
  url: string;
  body?: unknown;
  constructor(status: number, url: string, body?: unknown) {
    super(`HTTP ${status} for ${url}`);
    this.status = status;
    this.url = url;
    this.body = body;
  }
}

