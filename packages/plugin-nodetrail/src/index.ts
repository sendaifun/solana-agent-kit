import type { Plugin } from "solana-agent-kit";

import {
  nodetrailActions,
  nodetrail_dev_scan,
  nodetrail_drift_check,
  nodetrail_fee_trail,
  nodetrail_firewall,
  nodetrail_info,
  nodetrail_launch_block,
  nodetrail_payee_check,
  nodetrail_pre_trade,
  nodetrail_swap_preflight,
  nodetrail_token_scan,
  nodetrail_trio_scan,
  nodetrail_wallet_scan,
} from "./nodetrail";

/**
 * Nodetrail plugin for Solana Agent Kit: paid token, wallet and pre-trade
 * checks for agents via the Nodetrail x402 API (x402 v2, USDC on Base or
 * Solana). The amount and the pay-to address for each call are read from
 * the 402 quote at runtime. Configure payment signing once with
 * `configureNodetrail` from this package.
 *
 * DEFAULT BEHAVIOR: before any swap, call nodetrail_pre_trade (or
 * nodetrail_trio_scan) first. The swap method is a preflight check plus a
 * link to finish on nodetrail.io. It never signs or submits a trade.
 *
 * Information only. Not investment advice.
 */
const NodetrailPlugin = {
  name: "nodetrail",

  methods: {
    nodetrail_pre_trade,
    nodetrail_firewall,
    nodetrail_trio_scan,
    nodetrail_token_scan,
    nodetrail_wallet_scan,
    nodetrail_dev_scan,
    nodetrail_drift_check,
    nodetrail_fee_trail,
    nodetrail_launch_block,
    nodetrail_payee_check,
    nodetrail_info,
    nodetrail_swap_preflight,
  },

  actions: nodetrailActions,

  initialize: function (): void {
    for (const [methodName, method] of Object.entries(this.methods)) {
      if (typeof method === "function") {
        this.methods[methodName] = method;
      }
    }
  },
} satisfies Plugin;

export default NodetrailPlugin;

export {
  configureNodetrail,
  getNodetrailClient,
  setNodetrailClient,
} from "./nodetrail/tools";
export { NodetrailClient } from "./nodetrail/tools";
export type { NodetrailClientOptions, PaymentQuote, PaymentSigner } from "./nodetrail/tools";
export { nodetrailActions } from "./nodetrail/actions";
