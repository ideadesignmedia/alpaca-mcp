import { ToolInput } from "./types.js";

export const data_stocks_latest_bar: ToolInput = {
  name: "alpaca.data.stocks.latest_bar",
  description: "Get the latest minute bar for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksLatestBar(input.symbol); }
};

export const data_stocks_latest_bar_multi: ToolInput = {
  name: "alpaca.data.stocks.latest_bar_multi",
  description: "Get the latest minute bars for multiple symbols",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } } }, required: ["symbols"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksLatestBarMulti({ symbols: input.symbols.join(",") }); }
};

export const data_stocks_latest_quote: ToolInput = {
  name: "alpaca.data.stocks.latest_quote",
  description: "Get the latest quote for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksLatestQuote(input.symbol); }
};

export const data_stocks_latest_trade: ToolInput = {
  name: "alpaca.data.stocks.latest_trade",
  description: "Get the latest trade for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksLatestTrade(input.symbol); }
};

export const data_stocks_snapshot: ToolInput = {
  name: "alpaca.data.stocks.snapshot",
  description: "Get snapshot for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksSnapshot(input.symbol); }
};

export const data_stocks_snapshots: ToolInput = {
  name: "alpaca.data.stocks.snapshots",
  description: "Get snapshots for multiple stock symbols",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } } }, required: ["symbols"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.stocksSnapshots(input.symbols.join(",")); }
};

export const data_stocks_bars: ToolInput = {
  name: "alpaca.data.stocks.bars",
  description: "Get historical bars for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" }, start: { type: "string" }, end: { type: "string" }, timeframe: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { const { symbol, ...qs } = input; return ctx.alpaca.data.stocksBars(symbol, qs); }
};

export const data_stocks_quotes: ToolInput = {
  name: "alpaca.data.stocks.quotes",
  description: "Get historical quotes for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { const { symbol, ...qs } = input; return ctx.alpaca.data.stocksQuotes(symbol, qs); }
};

export const data_stocks_trades: ToolInput = {
  name: "alpaca.data.stocks.trades",
  description: "Get historical trades for a stock symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { const { symbol, ...qs } = input; return ctx.alpaca.data.stocksTrades(symbol, qs); }
};

export const data_options_snapshots: ToolInput = {
  name: "alpaca.data.options.snapshots",
  description: "Get latest trades, quotes and greeks for multiple option contract symbols",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } } }, required: ["symbols"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsSnapshots(input.symbols.join(",")); }
};

export const data_options_latest_trades: ToolInput = {
  name: "alpaca.data.options.latest_trades",
  description: "Get latest trades for multiple option contract symbols",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } } }, required: ["symbols"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsLatestTrades(input.symbols.join(",")); }
};

export const data_options_latest_quotes: ToolInput = {
  name: "alpaca.data.options.latest_quotes",
  description: "Get latest quotes for multiple option contract symbols",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } } }, required: ["symbols"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsLatestQuotes(input.symbols.join(",")); }
};

export const data_options_chain: ToolInput = {
  name: "alpaca.data.options.chain",
  description: "Get option chain snapshot for an underlying symbol",
  inputSchema: { type: "object", properties: { underlying: { type: "string" } }, required: ["underlying"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionChain(input.underlying); }
};

export const data_options_bars: ToolInput = {
  name: "alpaca.data.options.bars",
  description: "Get historical option bars with filters",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } }, start: { type: "string" }, end: { type: "string" }, timeframe: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsBars({ ...input, symbols: input.symbols?.join(",") }); }
};

export const data_options_trades: ToolInput = {
  name: "alpaca.data.options.trades",
  description: "Get historical option trades",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsTrades({ ...input, symbols: input.symbols?.join(",") }); }
};

export const data_options_quotes: ToolInput = {
  name: "alpaca.data.options.quotes",
  description: "Get historical option quotes",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.optionsQuotes({ ...input, symbols: input.symbols?.join(",") }); }
};

export const data_news: ToolInput = {
  name: "alpaca.data.news",
  description: "Get news articles",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } }, start: { type: "string" }, end: { type: "string" }, limit: { type: "number" }, page_token: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.news({ ...input, symbols: input.symbols?.join(",") }); }
};

export const data_corporate_actions: ToolInput = {
  name: "alpaca.data.corporate_actions",
  description: "Get corporate actions for symbols in a date range",
  inputSchema: { type: "object", properties: { symbols: { type: "array", items: { type: "string" } }, start: { type: "string" }, end: { type: "string" }, types: { type: "array", items: { type: "string" } }, limit: { type: "number" }, page_token: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.data.corporateActions({ ...input, symbols: input.symbols?.join(","), types: input.types?.join(",") }); }
};

