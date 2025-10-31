import { ToolInput } from "./types.js";

export const get_account: ToolInput = {
  name: "alpaca.get_account",
  description: "Get account information",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.getAccount(); }
};

export const get_account_config: ToolInput = {
  name: "alpaca.get_account_config",
  description: "Get account configuration",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.getAccountConfig(); }
};

export const update_account_config: ToolInput = {
  name: "alpaca.update_account_config",
  description: "Update account configuration",
  inputSchema: { type: "object", properties: { body: { type: "object" } }, required: ["body"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.updateAccountConfig(input.body); }
};

export const list_account_activities: ToolInput = {
  name: "alpaca.list_account_activities",
  description: "List account activities",
  inputSchema: { type: "object", properties: { activity_types: { type: "string" }, after: { type: "string" }, until: { type: "string" }, page_size: { type: "number" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.listAccountActivities(input); }
};

export const list_assets: ToolInput = {
  name: "alpaca.list_assets",
  description: "List assets",
  inputSchema: { type: "object", properties: { status: { type: "string" }, asset_class: { type: "string" }, exchange: { type: "string" }, symbol: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.listAssets(input); }
};

export const get_asset: ToolInput = {
  name: "alpaca.get_asset",
  description: "Get asset by symbol or id",
  inputSchema: { type: "object", properties: { symbol_or_id: { type: "string" } }, required: ["symbol_or_id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getAsset(input.symbol_or_id); }
};

export const list_positions: ToolInput = {
  name: "alpaca.list_positions",
  description: "List current positions",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.listPositions(); }
};

export const get_position: ToolInput = {
  name: "alpaca.get_position",
  description: "Get position for a symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getPosition(input.symbol); }
};

export const close_position: ToolInput = {
  name: "alpaca.close_position",
  description: "Close position for a symbol",
  inputSchema: { type: "object", properties: { symbol: { type: "string" }, qty: { type: "string" }, percentage: { type: "string" }, force: { type: "boolean" }, time_in_force: { type: "string" } }, required: ["symbol"], additionalProperties: false },
  async execute({ input, ctx }) { const { symbol, ...body } = input; return ctx.alpaca.trading.closePosition(symbol, body); }
};

export const close_all_positions: ToolInput = {
  name: "alpaca.close_all_positions",
  description: "Close all positions",
  inputSchema: { type: "object", properties: { cancel_orders: { type: "boolean" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.closeAllPositions(input); }
};

export const create_order: ToolInput = {
  name: "alpaca.create_order",
  description: "Create an order for stocks or options",
  inputSchema: { type: "object", properties: {
    symbol: { type: "string" },
    qty: { type: "string" },
    notional: { type: "string" },
    side: { type: "string", enum: ["buy", "sell"] },
    type: { type: "string" },
    time_in_force: { type: "string" },
    limit_price: { type: "string" },
    stop_price: { type: "string" },
    client_order_id: { type: "string" },
    extended_hours: { type: "boolean" },
    trail_price: { type: "string" },
    trail_percent: { type: "string" }
  }, required: ["symbol", "side", "type", "time_in_force"], additionalProperties: false },
  async execute({ input, ctx }) {
    if (!input.qty && !input.notional) throw new Error("Provide qty or notional");
    return ctx.alpaca.trading.createOrder(input);
  }
};

export const get_order: ToolInput = {
  name: "alpaca.get_order",
  description: "Get order by id or client order id",
  inputSchema: { type: "object", properties: { id_or_client_order_id: { type: "string" } }, required: ["id_or_client_order_id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getOrder(input.id_or_client_order_id); }
};

export const list_orders: ToolInput = {
  name: "alpaca.list_orders",
  description: "List orders",
  inputSchema: { type: "object", properties: { status: { type: "string" }, limit: { type: "number" }, after: { type: "string" }, until: { type: "string" }, direction: { type: "string" }, nested: { type: "boolean" }, symbols: { type: "array", items: { type: "string" } } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.listOrders(input); }
};

export const cancel_order: ToolInput = {
  name: "alpaca.cancel_order",
  description: "Cancel order by id",
  inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.cancelOrder(input.id); }
};

export const cancel_all_orders: ToolInput = {
  name: "alpaca.cancel_all_orders",
  description: "Cancel all open orders",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.cancelAllOrders(); }
};

export const replace_order: ToolInput = {
  name: "alpaca.replace_order",
  description: "Replace an existing order by id",
  inputSchema: { type: "object", properties: { id: { type: "string" }, body: { type: "object" } }, required: ["id", "body"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.replaceOrder(input.id, input.body); }
};

export const list_watchlists: ToolInput = {
  name: "alpaca.list_watchlists",
  description: "List all watchlists",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.listWatchlists(); }
};

export const get_watchlist: ToolInput = {
  name: "alpaca.get_watchlist",
  description: "Get watchlist by id",
  inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getWatchlist(input.id); }
};

export const get_watchlist_by_name: ToolInput = {
  name: "alpaca.get_watchlist_by_name",
  description: "Get watchlist by name",
  inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getWatchlistByName(input.name); }
};

export const create_watchlist: ToolInput = {
  name: "alpaca.create_watchlist",
  description: "Create a watchlist",
  inputSchema: { type: "object", properties: { name: { type: "string" }, symbols: { type: "array", items: { type: "string" } } }, required: ["name"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.createWatchlist(input); }
};

export const update_watchlist: ToolInput = {
  name: "alpaca.update_watchlist",
  description: "Update a watchlist",
  inputSchema: { type: "object", properties: { id: { type: "string" }, name: { type: "string" }, symbols: { type: "array", items: { type: "string" } } }, required: ["id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.updateWatchlist(input.id, { name: input.name, symbols: input.symbols }); }
};

export const delete_watchlist: ToolInput = {
  name: "alpaca.delete_watchlist",
  description: "Delete a watchlist",
  inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.deleteWatchlist(input.id); }
};

export const add_to_watchlist: ToolInput = {
  name: "alpaca.add_to_watchlist",
  description: "Add a symbol to watchlist",
  inputSchema: { type: "object", properties: { id: { type: "string" }, symbol: { type: "string" } }, required: ["id", "symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.addToWatchlist(input.id, input.symbol); }
};

export const remove_from_watchlist: ToolInput = {
  name: "alpaca.remove_from_watchlist",
  description: "Remove a symbol from watchlist",
  inputSchema: { type: "object", properties: { id: { type: "string" }, symbol: { type: "string" } }, required: ["id", "symbol"], additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.removeFromWatchlist(input.id, input.symbol); }
};

export const get_clock: ToolInput = {
  name: "alpaca.get_clock",
  description: "Get market clock",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  async execute({ ctx }) { return ctx.alpaca.trading.getClock(); }
};

export const get_calendar: ToolInput = {
  name: "alpaca.get_calendar",
  description: "Get market calendar",
  inputSchema: { type: "object", properties: { start: { type: "string" }, end: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getCalendar(input); }
};

export const get_portfolio_history: ToolInput = {
  name: "alpaca.get_portfolio_history",
  description: "Get portfolio history",
  inputSchema: { type: "object", properties: { period: { type: "string" }, timeframe: { type: "string" }, date_end: { type: "string" }, extended_hours: { type: "boolean" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.getPortfolioHistory(input); }
};

export const list_announcements: ToolInput = {
  name: "alpaca.list_announcements",
  description: "List corporate action announcements",
  inputSchema: { type: "object", properties: { start: { type: "string" }, end: { type: "string" }, ca_types: { type: "string" }, since: { type: "string" }, until: { type: "string" }, direction: { type: "string" }, symbol: { type: "string" } }, additionalProperties: false },
  async execute({ input, ctx }) { return ctx.alpaca.trading.listAnnouncements(input); }
};

