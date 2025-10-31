#!/usr/bin/env node
import { startServer } from "./server.js";

function parseArgs(argv: string[]) {
  const out: any = {};
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "serve") continue; // legacy alias, no effect
    if (a === "--paper") { out.paper = true; continue; }
    const next = argv[i + 1];
    if (a === "--key-id" && next) { out.keyId = next; i++; continue; }
    if (a === "--secret-key" && next) { out.secretKey = next; i++; continue; }
    throw new Error(`Unknown argument: ${a}`);
  }
  return out;
}

function printUsage() {
  console.error("Use: alpaca-mcp [--paper] [--key-id KEY] [--secret-key KEY]");
}

async function main() {
  let args: any;
  try {
    args = parseArgs(process.argv);
  } catch (e: any) {
    printUsage();
    console.error(e?.message || String(e));
    process.exit(1);
  }

  try {
    await startServer(args);
    console.log("alpaca-mcp ready on stdio");
  } catch (e: any) {
    console.error(e?.message || String(e));
    process.exit(1);
  }
}

main();
