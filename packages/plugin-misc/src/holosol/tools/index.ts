import type { HolosolAgent, HolosolChain, HolosolRpcOptions } from "../types";

const DEFAULT_BASE_URL = "https://holosol.xyz";
const DEFAULT_FTL_URL = "https://ftl.holosol.xyz";

function resolveBaseUrl(agent?: HolosolAgent, override?: string): string {
  const raw =
    override ||
    agent?.config?.HOLOSOL_BASE_URL ||
    process.env.HOLOSOL_BASE_URL ||
    DEFAULT_BASE_URL;
  return raw.replace(/\/+$/, "");
}

function resolveFtlUrl(agent?: HolosolAgent, override?: string): string {
  const raw =
    override ||
    agent?.config?.HOLOSOL_FTL_URL ||
    process.env.HOLOSOL_FTL_URL ||
    DEFAULT_FTL_URL;
  return raw.replace(/\/+$/, "");
}

function resolveSessionToken(
  agent?: HolosolAgent,
  override?: string,
): string | undefined {
  return (
    override ||
    agent?.config?.HOLOSOL_SESSION_TOKEN ||
    process.env.HOLOSOL_SESSION_TOKEN ||
    undefined
  );
}

export function getHolosolRpcUrl(
  agent?: HolosolAgent,
  options: {
    chain?: HolosolChain;
    baseUrl?: string;
    sessionToken?: string;
  } = {},
): string {
  const base = resolveBaseUrl(agent, options.baseUrl);
  const token = resolveSessionToken(agent, options.sessionToken);
  const normalized = (options.chain ?? "solana").toLowerCase();
  if (token) {
    return normalized === "solana"
      ? `${base}/s/${encodeURIComponent(token)}`
      : `${base}/s/${encodeURIComponent(token)}/evm/${encodeURIComponent(normalized)}`;
  }
  return normalized === "solana"
    ? `${base}/rpc`
    : `${base}/evm/${encodeURIComponent(normalized)}`;
}

export async function holosolRpcRequest(
  agent: HolosolAgent,
  method: string,
  params: unknown[] | Record<string, unknown> = [],
  options: HolosolRpcOptions = {},
): Promise<Record<string, any>> {
  const chain = options.chain ?? "solana";
  const url = getHolosolRpcUrl(agent, {
    chain,
    baseUrl: options.baseUrl,
    sessionToken: options.sessionToken,
  });
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (options.paymentSignature) {
    headers["PAYMENT-SIGNATURE"] = options.paymentSignature;
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: options.id ?? 1,
      method,
      params,
    }),
  });

  const body = (await res.json().catch(() => ({}))) as Record<string, any>;
  if (res.status === 402) {
    return {
      status: "payment_required",
      httpStatus: 402,
      endpoint: url,
      chain,
      paymentRequiredHeader: res.headers.get("PAYMENT-REQUIRED") ?? undefined,
      quote: body,
    };
  }
  if (!res.ok) {
    throw new Error(
      `Holosol RPC (${chain}) returned HTTP ${res.status}: ${JSON.stringify(body).slice(0, 300)}`,
    );
  }
  return {
    status: "success",
    httpStatus: res.status,
    endpoint: url,
    chain,
    result: body.result ?? body,
  };
}

export async function holosolGetPricing(
  agent: HolosolAgent,
  baseUrl?: string,
): Promise<Record<string, any>> {
  const base = resolveBaseUrl(agent, baseUrl);
  const res = await fetch(`${base}/x402/pricing`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Holosol pricing returned HTTP ${res.status}`);
  }
  return (await res.json()) as Record<string, any>;
}

export async function holosolClaimSession(
  agent: HolosolAgent,
  chain: HolosolChain,
  txSig: string,
  baseUrl?: string,
): Promise<Record<string, any>> {
  const base = resolveBaseUrl(agent, baseUrl);
  const res = await fetch(`${base}/x402/claim`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ chain, txSig }),
  });
  const body = (await res.json().catch(() => ({}))) as Record<string, any>;
  if (!res.ok) {
    throw new Error(
      `Holosol claim returned HTTP ${res.status}: ${JSON.stringify(body).slice(0, 300)}`,
    );
  }
  return body;
}

export async function holosolFtlMcpCall(
  agent: HolosolAgent,
  toolName: string,
  args: Record<string, unknown> = {},
  ftlUrl?: string,
): Promise<Record<string, any>> {
  const base = resolveFtlUrl(agent, ftlUrl);
  const res = await fetch(`${base}/mcp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: toolName, arguments: args },
    }),
  });
  const body = (await res.json().catch(() => ({}))) as Record<string, any>;
  if (!res.ok && res.status !== 402) {
    throw new Error(
      `FTL MCP tool ${toolName} returned HTTP ${res.status}: ${JSON.stringify(body).slice(0, 300)}`,
    );
  }
  return {
    httpStatus: res.status,
    endpoint: `${base}/mcp`,
    toolName,
    response: body,
  };
}
