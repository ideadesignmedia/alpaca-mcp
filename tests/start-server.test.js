import test from "node:test";
import assert from "node:assert/strict";

test("startServer boots without runtime errors", async (t) => {
  const { startServer } = await import("../dist/server.js");

  const start = await startServer({
    keyId: "KEY_TEST",
    secretKey: "SECRET_TEST",
    paper: true
  });
  console.log('STARTED')

  t.after(async () => {
    await start.server.stop();
    process.exit(0)
  });

  assert.ok(start.server, "startServer should return a server instance");
  assert.equal(typeof start.server.stop, "function", "server.stop should be available");
  console.log("Looks good, should stop.")
});
