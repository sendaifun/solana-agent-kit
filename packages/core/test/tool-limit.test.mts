import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import type { SolanaAgentKit } from "../src/agent";
import { createClaudeTools } from "../src/claude";
import { createLangchainTools } from "../src/langchain";
import { createOpenAITools } from "../src/openai";
import type { Action } from "../src/types/action";
import { createSolanaTools } from "../src/vercel-ai";

// Tool registration never invokes a handler or needs a wallet.
const agent = {} as SolanaAgentKit;
const actions: Action[] = Array.from({ length: 129 }, (_, index) => ({
  name: `action_${index}`,
  description: "Test action",
  similes: [],
  examples: [],
  schema: z.object({}),
  handler: async () => ({}),
}));

for (const build of [
  createClaudeTools,
  createLangchainTools,
  createOpenAITools,
  createSolanaTools,
]) {
  for (const count of [127, 128, 129]) {
    test(`${build.name} respects the limit with ${count} actions`, (t) => {
      const warn = t.mock.method(console, "warn", () => {});
      const tools = build(agent, actions.slice(0, count));
      const names = Array.isArray(tools)
        ? tools.map((tool) => tool.name)
        : Object.values(tools).map((tool) => "id" in tool && tool.id);
      assert.deepEqual(
        names,
        actions.slice(0, Math.min(count, 128)).map((a) => a.name),
      );
      assert.equal(warn.mock.callCount(), count > 128 ? 1 : 0);
    });
  }
}
