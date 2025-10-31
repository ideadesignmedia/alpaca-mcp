import { AlpacaHttp } from "../core/client.js";

export class DataApi {
  constructor(private http: AlpacaHttp) {}

  stocksLatestBarMulti(qs: { symbols: string }) { return this.http.json("data", "/v2/stocks/bars/latest", {}, qs); }
  stocksLatestBar(symbol: string) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/bars/latest`); }
  stocksLatestQuote(symbol: string) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/quotes/latest`); }
  stocksLatestTrade(symbol: string) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/trades/latest`); }
  stocksSnapshot(symbol: string) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/snapshot`); }
  stocksSnapshots(symbolsCsv: string) { return this.http.json("data", `/v2/stocks/snapshots`, {}, { symbols: symbolsCsv }); }

  stocksBars(symbol: string, qs: any) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/bars`, {}, qs); }
  stocksQuotes(symbol: string, qs: any) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/quotes`, {}, qs); }
  stocksTrades(symbol: string, qs: any) { return this.http.json("data", `/v2/stocks/${encodeURIComponent(symbol)}/trades`, {}, qs); }

  optionsSnapshots(symbolsCsv: string) { return this.http.json("data", "/v1beta1/options/snapshots", {}, { symbols: symbolsCsv }); }
  optionsLatestTrades(symbolsCsv: string) { return this.http.json("data", "/v1beta1/options/trades/latest", {}, { symbols: symbolsCsv }); }
  optionsLatestQuotes(symbolsCsv: string) { return this.http.json("data", "/v1beta1/options/quotes/latest", {}, { symbols: symbolsCsv }); }
  optionChain(underlying: string) { return this.http.json("data", `/v1beta1/options/snapshots/${encodeURIComponent(underlying)}`); }

  optionsBars(qs: any) { return this.http.json("data", "/v1beta1/options/bars", {}, qs); }
  optionsTrades(qs: any) { return this.http.json("data", "/v1beta1/options/trades", {}, qs); }
  optionsQuotes(qs: any) { return this.http.json("data", "/v1beta1/options/quotes", {}, qs); }

  news(qs: any) { return this.http.json("data", "/v1beta1/news", {}, qs); }

  corporateActions(qs: any) { return this.http.json("data", "/v1/corporate-actions", {}, qs); }
}

