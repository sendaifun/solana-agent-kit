import type { z } from "zod";

export interface HolosolAgentConfig {
  HOLOSOL_BASE_URL?: string;
  HOLOSOL_FTL_URL?: string;
  HOLOSOL_SESSION_TOKEN?: string;
}

export interface HolosolAgent {
  config?: HolosolAgentConfig;
}

export interface HolosolActionExample {
  input: Record<string, any>;
  output: Record<string, any>;
  explanation: string;
}

export interface HolosolAction {
  name: string;
  similes: string[];
  description: string;
  examples: HolosolActionExample[][];
  schema: z.ZodType<any>;
  handler: (
    agent: HolosolAgent,
    input: Record<string, any>,
  ) => Promise<Record<string, any>>;
}

export type HolosolChain =
  | "solana"
  | "ethereum"
  | "base"
  | "arbitrum"
  | "optimism"
  | "polygon"
  | "avalanche"
  | "bnb"
  | "monad"
  | "hyperevm"
  | "sei"
  | "xlayer"
  | "robinhood"
  | "elysium"
  | (string & {});

export interface HolosolRpcOptions {
  chain?: HolosolChain;
  sessionToken?: string;
  baseUrl?: string;
  paymentSignature?: string;
  id?: string | number;
}
