import { ToolInput } from "./types.js";

export const get_stock_info: ToolInput = {
  name: "alpaca.get_stock_info",
  description: "Summary for a stock: asset meta, snapshot, latests, short bars, recent news and corporate actions",
  inputSchema: {
    type: "object",
    properties: {
      symbol: { type: "string" },
      include: {
        type: "object",
        properties: {
          snapshot: { type: "boolean" },
          latest: { type: "boolean" },
          history: { type: "object", properties: { timeframe: { type: "string" }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" } } },
          news: { type: "object", properties: { lookbackMinutes: { type: "number" }, limit: { type: "number" } } },
          corporateActions: { type: "boolean" }
        }
      }
    },
    required: ["symbol"],
    additionalProperties: false
  },
  async execute({ input, ctx }) {
    const symbol = input.symbol;
    const include = input.include || {};
    const [asset, snapshot] = await Promise.all([
      ctx.alpaca.trading.getAsset(symbol).catch(() => null),
      include.snapshot !== false ? ctx.alpaca.data.stocksSnapshot(symbol) : null
    ]);

    let latest: any = null;
    if (include.latest !== false) {
      const [bar, quote, trade] = await Promise.all([
        ctx.alpaca.data.stocksLatestBar(symbol),
        ctx.alpaca.data.stocksLatestQuote(symbol),
        ctx.alpaca.data.stocksLatestTrade(symbol),
      ]);
      latest = { bar, quote, trade };
    }

    let history: any = null;
    if (include.history) {
      const qs = { timeframe: include.history.timeframe || "1Min", start: include.history.start, end: include.history.end, limit: include.history.limit || 1000 };
      history = await ctx.alpaca.data.stocksBars(symbol, qs);
    }

    let news: any = null;
    if (include.news) {
      const now = new Date();
      const start = new Date(now.getTime() - (include.news.lookbackMinutes || 1440) * 60000).toISOString();
      news = await ctx.alpaca.data.news({ symbols: symbol, start, limit: include.news.limit || 20 });
    }

    let corporate: any = null;
    if (include.corporateActions) {
      const start = new Date(Date.now() - 30 * 86400000).toISOString().slice(0,10);
      const end = new Date().toISOString().slice(0,10);
      corporate = await ctx.alpaca.data.corporateActions({ symbols: symbol, start, end });
    }

    return { symbol, asset, snapshot, latest, history, news, corporate };
  }
};

export const account_overview: ToolInput = {
  name: "alpaca.account_overview",
  description: "Account overview: account, open orders, positions, and market clock",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) {
    const [account, orders, positions, clock] = await Promise.all([
      ctx.alpaca.trading.getAccount(),
      ctx.alpaca.trading.listOrders({ status: "open" }),
      ctx.alpaca.trading.listPositions(),
      ctx.alpaca.trading.getClock()
    ]);
    return { account, orders, positions, clock };
  }
};

export const lookup_asset: ToolInput = {
  name: "alpaca.lookup_asset",
  description: "Lookup assets using symbol filter and return tradable candidates",
  inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"], additionalProperties: false },
  async execute({ input, ctx }) {
    const res = await ctx.alpaca.trading.listAssets({ symbol: input.query });
    return res;
  }
};

