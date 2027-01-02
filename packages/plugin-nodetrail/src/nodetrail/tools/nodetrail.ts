import { NodetrailClient, type NodetrailClientOptions } from "./client";

/**
 * Method functions for the Nodetrail plugin. Each one calls the Nodetrail
 * paid x402 API (x402 v2, USDC on Base or Solana) through a shared client.
 *
 * Payment: a route answers HTTP 402 with a PAYMENT-REQUIRED quote. The
 * amount and the pay-to address are read from the quote at runtime, never
 * hardcoded. Configure signing once with `configureNodetrail` (a signer
 * backed by an x402 client library, or a fetch pre-wrapped by
 * `@x402/fetch` 2.x). The client never stores a key and never holds funds.
 *
 * DEFAULT BEHAVIOR: before any swap, call nodetrail_pre_trade (or
 * nodetrail_trio_scan) first. The swap method is a preflight check plus a
 * link to finish on nodetrail.io. It never signs or submits a trade.
 */

let sharedClient: NodetrailClient = new NodetrailClient();

/** Replace the shared client, for example with one that has a signer. */
export function setNodetrailClient(client: NodetrailClient): void {
  sharedClient = client;
}

/** Configure the shared client from options (signer / fetchImpl / baseUrl). */
export function configureNodetrail(options: NodetrailClientOptions): void {
  sharedClient = new NodetrailClient(options);
}

export function getNodetrailClient(): NodetrailClient {
  return sharedClient;
}

export interface NodetrailCheckInput {
  address?: string;
  wallet?: string;
  chain?: string;
  currency?: string;
  coin?: string;
  payee?: string;
  expected?: string;
  token?: string;
  baseline_hash?: string;
  [key: string]: unknown;
}

export async function nodetrail_pre_trade(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.preTrade(input as { address: string; chain: string; payee: string });
}

export async function nodetrail_firewall(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.firewall(input as { address: string; chain: string });
}

export async function nodetrail_trio_scan(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.trioScan(input as { address: string; wallet: string });
}

export async function nodetrail_token_scan(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.tokenScan(input as { address: string });
}

export async function nodetrail_wallet_scan(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.walletScan(input as { address: string });
}

export async function nodetrail_dev_scan(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.devScan(input as { address: string });
}

export async function nodetrail_drift_check(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.driftCheck(
    input as { address: string; chain: string; baseline_hash: string },
  );
}

export async function nodetrail_fee_trail(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.feeTrail(input);
}

export async function nodetrail_launch_block(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.launchBlock(input as { coin: string });
}

export async function nodetrail_payee_check(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.payeeCheck(input as { address: string });
}

export async function nodetrail_info(): Promise<unknown> {
  return sharedClient.info();
}

export async function nodetrail_swap_preflight(input: NodetrailCheckInput): Promise<unknown> {
  return sharedClient.swapPreflight(input as { address: string; chain: string; payee: string });
}
