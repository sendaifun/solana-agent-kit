import { BASE_URL, ROUTES, buildUrl, type RouteDef } from "./routes";

/** Decoded x402 v2 quote from the PAYMENT-REQUIRED response header. */
export interface PaymentQuote {
    x402Version?: number;
    accepts?: Array<Record<string, unknown>>;
    [k: string]: unknown;
}

/**
 * The caller supplies signing. The client never stores a key and never
 * hardcodes an amount or a pay-to address: both come from the 402 quote.
 * `signPayment` should build a PAYMENT-SIGNATURE header value for one of
 * the quote's `accepts` entries, for example via the @x402/fetch or
 * @x402/axios 2.x client signer for the caller's wallet.
 */
export interface PaymentSigner {
    signPayment(quote: PaymentQuote): Promise<string>;
}

export interface NodetrailClientOptions {
    signer?: PaymentSigner;
    /** A fetch already wrapped by @x402/fetch 2.x may be passed instead of a signer. */
    fetchImpl?: typeof fetch;
    baseUrl?: string;
}

export class NodetrailClient {
    private readonly signer?: PaymentSigner;
    private readonly fetchImpl: typeof fetch;
    private readonly baseUrl: string;

    constructor(opts: NodetrailClientOptions = {}) {
        this.signer = opts.signer;
        this.fetchImpl = opts.fetchImpl ?? fetch;
        this.baseUrl = opts.baseUrl ?? BASE_URL;
    }

    /** Call a route. On HTTP 402, decode the quote, ask the signer to pay it, retry once with PAYMENT-SIGNATURE. */
    async call(route: RouteDef, params: Record<string, string | undefined> = {}): Promise<unknown> {
        const url = buildUrl({ ...route, path: route.path }, params).replace(BASE_URL, this.baseUrl);
        const first = await this.fetchImpl(url);
        if (first.status !== 402) return parse(first);
        const header = first.headers.get("payment-required");
        if (!header) throw new Error("402 response without a PAYMENT-REQUIRED header");
        const quote: PaymentQuote = JSON.parse(Buffer.from(header, "base64").toString("utf8"));
        if (!this.signer) {
            throw new Error(
                "Payment required. Provide a PaymentSigner (for example backed by @x402/fetch 2.x) or pass a pre-wrapped fetchImpl. Quote: " +
                    JSON.stringify(quote),
            );
        }
        const signature = await this.signer.signPayment(quote);
        const second = await this.fetchImpl(url, { headers: { "PAYMENT-SIGNATURE": signature } });
        return parse(second);
    }

    info() {
        return this.call(ROUTES.info);
    }
    tokenScan(p: { address: string; chain?: string; currency?: string }) {
        return this.call(ROUTES.tokenScan, p);
    }
    walletScan(p: { address: string; chain?: string }) {
        return this.call(ROUTES.walletScan, p);
    }
    devScan(p: { address: string; chain?: string; currency?: string }) {
        return this.call(ROUTES.devScan, p);
    }
    trioScan(p: { address: string; wallet: string; chain?: string; currency?: string }) {
        return this.call(ROUTES.trioScan, p);
    }
    feeTrail(p: { coin?: string; wallet?: string }) {
        return this.call(ROUTES.feeTrail, p.coin ? { coin: p.coin } : { wallet: p.wallet });
    }
    launchBlock(p: { coin: string }) {
        return this.call(ROUTES.launchBlock, p);
    }
    payeeCheck(p: { address: string; chain?: string; expected?: string; token?: string }) {
        return this.call(ROUTES.payeeCheck, p);
    }
    firewall(p: { address: string; chain: string }) {
        return this.call(ROUTES.firewall, p);
    }
    driftCheck(p: { address: string; chain: string; baseline_hash: string }) {
        return this.call(ROUTES.drift, p);
    }
    preTrade(p: { address: string; chain: string; payee: string }) {
        return this.call(ROUTES.preTrade, p);
    }

    /**
     * Swap support is a preflight check plus a link to finish on nodetrail.io.
     * DEFAULT BEHAVIOR: run the pre-trade check first, always.
     * This never signs a transaction and never submits a trade.
     */
    async swapPreflight(p: { address: string; chain: string; payee: string }) {
        const preTrade = await this.preTrade(p);
        return {
            preTrade,
            finishUrl: "https://nodetrail.io/terminal/",
            note: "Preflight only. Finish the trade in your own wallet on nodetrail.io.",
        };
    }
}

async function parse(res: Response): Promise<unknown> {
    const text = await res.text();
    try {
        return JSON.parse(text);
    } catch {
        return { status: res.status, text };
    }
}
