import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import type { SolanaAgentKit } from "solana-agent-kit";
import {
  SOFINANCE_MCP_URL,
  sofinanceGetPositionPerformanceAction,
  sofinanceGetPositionRangeStatusAction,
  sofinanceGetRangeAprAction,
  sofinanceListPoolsAction,
  sofinanceListPositionsAction,
} from "./src/sofinance";

const originalFetch = globalThis.fetch;

const mockAgent = {
  wallet: {
    publicKey: {
      toBase58: () => "11111111111111111111111111111111",
    },
  },
} as unknown as SolanaAgentKit;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("SoFinance read-only plugin-defi actions", () => {
  it("lists Solana same-stock pools via MCP JSON-RPC", async () => {
    let capturedUrl = "";
    let capturedBody: Record<string, unknown> = {};

    globalThis.fetch = (async (
      url: string | URL | Request,
      init?: RequestInit,
    ) => {
      capturedUrl = String(url);
      capturedBody = JSON.parse(String(init?.body));
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  pools: [{ pair: "NVDA/NVDAx", protocol: "raydium" }],
                }),
              },
            ],
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }) as typeof fetch;

    const result = await sofinanceListPoolsAction.handler(mockAgent, {
      symbol: "NVDA",
      sortBy: "apr7d",
    });

    assert.equal(capturedUrl, SOFINANCE_MCP_URL);
    assert.equal(capturedBody.method, "tools/call");
    assert.deepEqual(capturedBody.params, {
      name: "pools_list",
      arguments: { symbol: "NVDA", sortBy: "apr7d" },
    });
    assert.equal(result.status, "success");
    assert.equal(
      (result.data as { pools: Array<{ pair: string }> }).pools[0].pair,
      "NVDA/NVDAx",
    );
  });

  it("gets 7-day range APR presets for a pool", async () => {
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 2,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify({
                  poolId: "pool-1",
                  presets: { tight: { apr7d: 27.46 } },
                }),
              },
            ],
          },
        }),
        { status: 200 },
      )) as typeof fetch;

    const result = await sofinanceGetRangeAprAction.handler(mockAgent, {
      poolId: "pool-1",
    });
    assert.equal(result.status, "success");
    assert.equal((result.data as { poolId: string }).poolId, "pool-1");
  });

  it("defaults wallet to agent publicKey when listing positions", async () => {
    let capturedArgs: Record<string, unknown> = {};
    globalThis.fetch = (async (
      _url: string | URL | Request,
      init?: RequestInit,
    ) => {
      const body = JSON.parse(String(init?.body));
      capturedArgs = body.params.arguments;
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 3,
          result: {
            content: [
              { type: "text", text: JSON.stringify({ positions: [] }) },
            ],
          },
        }),
        { status: 200 },
      );
    }) as typeof fetch;

    const result = await sofinanceListPositionsAction.handler(mockAgent, {});
    assert.equal(result.status, "success");
    assert.equal(capturedArgs.wallet, "11111111111111111111111111111111");
  });

  it("checks position range status and performance", async () => {
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 4,
          result: {
            content: [
              { type: "text", text: JSON.stringify({ inRange: true }) },
            ],
          },
        }),
        { status: 200 },
      )) as typeof fetch;

    const statusRes = await sofinanceGetPositionRangeStatusAction.handler(
      mockAgent,
      {
        positionMint: "mint-abc",
      },
    );
    assert.equal(statusRes.status, "success");

    const perfRes = await sofinanceGetPositionPerformanceAction.handler(
      mockAgent,
      {
        positionMint: "mint-abc",
        maxSignatures: 50,
      },
    );
    assert.equal(perfRes.status, "success");
  });

  it("returns error status on HTTP or MCP failure", async () => {
    globalThis.fetch = (async () =>
      new Response("rate limited", { status: 429 })) as typeof fetch;
    const result = await sofinanceListPoolsAction.handler(mockAgent, {});
    assert.equal(result.status, "error");
    assert.match(String(result.message), /429/);
  });
});
