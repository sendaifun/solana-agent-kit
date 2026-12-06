import type { SolanaAgentKit } from "solana-agent-kit";

export const DEFAULT_SENDOFF_AGENT_URL = "https://tokensafety.dedyn.io/agent";

export function getSendoffAgentUrl(agent?: SolanaAgentKit): string {
  const fromAgent = (agent?.config as Record<string, unknown> | undefined)
    ?.SENDOFF_AGENT_URL;
  const raw =
    (typeof fromAgent === "string" && fromAgent) ||
    process.env.SENDOFF_AGENT_URL ||
    DEFAULT_SENDOFF_AGENT_URL;
  return raw.replace(/\/+$/, "");
}

export function getAgentWallet(agent: SolanaAgentKit): string {
  return agent.wallet.publicKey.toBase58();
}

export async function sendoffRequest(
  agent: SolanaAgentKit | undefined,
  path: string,
  opts: { method?: string; body?: unknown } = {},
): Promise<unknown> {
  const base = getSendoffAgentUrl(agent);
  const res = await fetch(`${base}${path}`, {
    method: opts.method ?? "GET",
    headers: opts.body ? { "Content-Type": "application/json" } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    signal: AbortSignal.timeout(30_000),
  });
  const data = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
  if (!res.ok) {
    const message =
      typeof data === "object" && data && "error" in data
        ? String((data as { error: unknown }).error)
        : `Sendoff Agent API error ${res.status}`;
    throw new Error(message);
  }
  return data;
}
