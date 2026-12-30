import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import { zodToOpenAITool } from "../src/openai/utils";
import type { Action } from "../src/types/action";

test("nullable enums allow null without mutating a shared enum", () => {
  const network = z.enum(["devnet", "mainnet"]);
  const schema: Action["schema"] = z.object({
    preferred: network.nullable(),
    fallback: network,
  });
  const { properties } = zodToOpenAITool(schema, "choose", "Choose a network")
    .function.parameters;

  assert.deepEqual(network.options, ["devnet", "mainnet"]);
  assert.deepEqual(properties.preferred.type, ["string", "null"]);
  assert.deepEqual(properties.preferred.enum, ["devnet", "mainnet", null]);
  assert.deepEqual(properties.fallback.enum, ["devnet", "mainnet"]);
});

test("optional and nullable preserve the enum in either order", () => {
  const network = z.enum(["devnet", "mainnet"]);
  const schema: Action["schema"] = z.object({
    first: network.nullable().optional(),
    second: network.optional().nullable(),
  });
  const { properties, required } = zodToOpenAITool(schema, "choose", "Choose")
    .function.parameters;

  assert.deepEqual(required, ["first", "second"]);
  assert.deepEqual(properties.first.type, ["string", "null"]);
  assert.deepEqual(properties.first.enum, ["devnet", "mainnet", null]);
  assert.deepEqual(properties.first, properties.second);
});
