import { AlpacaHttp } from "../core/client.js";

export class TradingApi {
  constructor(private http: AlpacaHttp) {}

  getAccount() { return this.http.json("trading", "/v2/account"); }
  getAccountConfig() { return this.http.json("trading", "/v2/account/configurations"); }
  updateAccountConfig(body: any) { return this.http.json("trading", "/v2/account/configurations", { method: "PATCH", body: JSON.stringify(body) }); }
  listAccountActivities(qs: any) { return this.http.json("trading", "/v2/account/activities", {}, qs); }

  listAssets(qs: any) { return this.http.json("trading", "/v2/assets", {}, qs); }
  getAsset(symOrId: string) { return this.http.json("trading", `/v2/assets/${encodeURIComponent(symOrId)}`); }

  listPositions() { return this.http.json("trading", "/v2/positions"); }
  getPosition(symbol: string) { return this.http.json("trading", `/v2/positions/${encodeURIComponent(symbol)}`); }
  closePosition(symbol: string, body: any) { return this.http.json("trading", `/v2/positions/${encodeURIComponent(symbol)}`, { method: "DELETE", body: JSON.stringify(body) }); }
  closeAllPositions(qs?: any) { return this.http.json("trading", "/v2/positions", { method: "DELETE" }, qs); }

  createOrder(body: any) { return this.http.json("trading", "/v2/orders", { method: "POST", body: JSON.stringify(body) }); }
  getOrder(idOrClientId: string) { return this.http.json("trading", `/v2/orders/${encodeURIComponent(idOrClientId)}`); }
  listOrders(qs: any) { return this.http.json("trading", "/v2/orders", {}, qs); }
  cancelOrder(id: string) { return this.http.json("trading", `/v2/orders/${encodeURIComponent(id)}`, { method: "DELETE" }); }
  cancelAllOrders() { return this.http.json("trading", "/v2/orders", { method: "DELETE" }); }
  replaceOrder(id: string, body: any) { return this.http.json("trading", `/v2/orders/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(body) }); }

  listWatchlists() { return this.http.json("trading", "/v2/watchlists"); }
  getWatchlist(id: string) { return this.http.json("trading", `/v2/watchlists/${encodeURIComponent(id)}`); }
  getWatchlistByName(name: string) { return this.http.json("trading", `/v2/watchlists:by_name`, {}, { name }); }
  createWatchlist(body: any) { return this.http.json("trading", "/v2/watchlists", { method: "POST", body: JSON.stringify(body) }); }
  updateWatchlist(id: string, body: any) { return this.http.json("trading", `/v2/watchlists/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(body) }); }
  deleteWatchlist(id: string) { return this.http.json("trading", `/v2/watchlists/${encodeURIComponent(id)}`, { method: "DELETE" }); }
  addToWatchlist(id: string, symbol: string) { return this.http.json("trading", `/v2/watchlists/${encodeURIComponent(id)}`, { method: "POST", body: JSON.stringify({ symbol }) }); }
  removeFromWatchlist(id: string, symbol: string) { return this.http.json("trading", `/v2/watchlists/${encodeURIComponent(id)}/${encodeURIComponent(symbol)}`, { method: "DELETE" }); }

  getClock() { return this.http.json("trading", "/v2/clock"); }
  getCalendar(qs?: any) { return this.http.json("trading", "/v2/calendar", {}, qs); }

  getPortfolioHistory(qs?: any) { return this.http.json("trading", "/v2/account/portfolio/history", {}, qs); }

  listAnnouncements(qs?: any) { return this.http.json("trading", "/v2/corporate_actions/announcements", {}, qs); }
}

