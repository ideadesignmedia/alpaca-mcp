import { McpServer } from "@ideadesignmedia/open-ai.js";
import { AlpacaHttp } from "./core/client.js";
import { TradingApi } from "./alpaca/trading.js";
import { DataApi } from "./alpaca/data.js";
import * as T from "./tools/trading.js";
import * as D from "./tools/data.js";
import * as M from "./tools/macro.js";
import { toMcpTool, type ToolContext, type ToolInput } from "./tools/types.js";

export type ServerOpts = {
  keyId?: string;
  secretKey?: string;
  paper?: boolean;
};

export function makeClientFromOpts(opts: ServerOpts) {
  const key = opts.keyId || process.env.ALPACA_KEY_ID || "";
  const secret = opts.secretKey || process.env.ALPACA_SECRET_KEY || "";
  const paper = typeof opts.paper === "boolean" ? opts.paper : process.env.ALPACA_PAPER === "true";

  if (!key || !secret) {
    throw new Error("Provide --key-id/--secret-key or set ALPACA_KEY_ID and ALPACA_SECRET_KEY");
  }
  const http = new AlpacaHttp({ auth: { key, secret }, paper });
  const trading = new TradingApi(http);
  const data = new DataApi(http);
  return { http, trading, data };
}

export async function startServer(opts: ServerOpts = {}) {
  const alpaca = makeClientFromOpts(opts);
  const ctx: ToolContext = { alpaca: { trading: alpaca.trading, data: alpaca.data } };

  const toolDefinitions: ToolInput[] = [
    T.get_account, T.get_account_config, T.update_account_config, T.list_account_activities,
    T.list_assets, T.get_asset,
    T.list_positions, T.get_position, T.close_position, T.close_all_positions,
    T.create_order, T.get_order, T.list_orders, T.cancel_order, T.cancel_all_orders, T.replace_order,
    T.list_watchlists, T.get_watchlist, T.get_watchlist_by_name, T.create_watchlist, T.update_watchlist, T.delete_watchlist, T.add_to_watchlist, T.remove_from_watchlist,
    T.get_clock, T.get_calendar, T.get_portfolio_history, T.list_announcements,

    D.data_stocks_latest_bar, D.data_stocks_latest_bar_multi, D.data_stocks_latest_quote, D.data_stocks_latest_trade, D.data_stocks_snapshot, D.data_stocks_snapshots,
    D.data_stocks_bars, D.data_stocks_quotes, D.data_stocks_trades,
    D.data_options_snapshots, D.data_options_latest_trades, D.data_options_latest_quotes, D.data_options_chain,
    D.data_options_bars, D.data_options_trades, D.data_options_quotes,
    D.data_news, D.data_corporate_actions,

    M.get_stock_info, M.account_overview, M.lookup_asset
  ];

  const server = new McpServer({
    transports: ["stdio"],
    tools: toolDefinitions.map(tool => toMcpTool(tool, ctx)),
    metadata: { name: "alpaca-mcp" }
  });

  await server.start();

  return { server };
}
