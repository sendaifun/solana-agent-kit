/**
 * Canonical Nodetrail x402 v2 routes. Base: https://nodetrail.io
 * Prices are display metadata only. The amount actually paid is always
 * read from the 402 PAYMENT-REQUIRED quote at runtime.
 */
export interface RouteDef {
    path: string;
    priceUsd: string;
    params: string[];
    description: string;
}

export const BASE_URL = "https://nodetrail.io";

export const ROUTES: Record<string, RouteDef> = {
    info: {
        path: "/api/x402/v1/info",
        priceUsd: "0",
        params: [],
        description: "Prices, networks and status. No charge.",
    },
    tokenScan: {
        path: "/api/x402/v1/scan/token",
        priceUsd: "0.01",
        params: ["address", "chain?", "currency?"],
        description: "Quick token scan.",
    },
    walletScan: {
        path: "/api/x402/v1/scan/wallet",
        priceUsd: "0.02",
        params: ["address", "chain?"],
        description: "Quick wallet scan.",
    },
    devScan: {
        path: "/api/x402/v1/scan/dev",
        priceUsd: "0.03",
        params: ["address", "chain?", "currency?"],
        description: "Deep scan with deployer history.",
    },
    trioScan: {
        path: "/api/x402/v1/scan/trio",
        priceUsd: "0.05",
        params: ["address", "wallet", "chain?", "currency?"],
        description: "Token + wallet + deep scan in one payment.",
    },
    feeTrail: {
        path: "/api/x402/v1/fee-trail",
        priceUsd: "0.05",
        params: ["coin|wallet"],
        description: "Creator fee trail for a Solana launchpad coin or creator wallet.",
    },
    launchBlock: {
        path: "/api/x402/v1/launch-block",
        priceUsd: "0.02",
        params: ["coin"],
        description: "Launch block buyers and supply for a Solana launchpad coin.",
    },
    payeeCheck: {
        path: "/api/x402/v1/payee-check",
        priceUsd: "0.02",
        params: ["address", "chain?", "expected?", "token?"],
        description: "Facts about a receiving address before you pay it. $0.03 with the token parameter set.",
    },
    firewall: {
        path: "/api/x402/v1/firewall",
        priceUsd: "0.03",
        params: ["address", "chain"],
        description: "AI Agent Firewall: token facts, metadata firewall result, drift baseline.",
    },
    drift: {
        path: "/api/x402/v1/drift",
        priceUsd: "0.01",
        params: ["address", "chain", "baseline_hash"],
        description: "Drift check against an earlier scan baseline.",
    },
    preTrade: {
        path: "/api/x402/v1/pre-trade",
        priceUsd: "0.05",
        params: ["address", "chain", "payee"],
        description: "Pre-trade bundle: token scan + firewall + payee check, one payment.",
    },
};

export function buildUrl(route: RouteDef, params: Record<string, string | undefined>): string {
    const u = new URL(BASE_URL + route.path);
    for (const [k, v] of Object.entries(params)) {
        if (v !== undefined && v !== "") u.searchParams.set(k, v);
    }
    return u.toString();
}
