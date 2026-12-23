const BASE_URL = "https://curvecheck.net";
const MINT_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;

export interface CurveCheckOptions {
  apiKey?: string;
  fresh?: boolean;
  limit?: number;
}

export interface CurveCheckRiskReport {
  api_version?: string;
  schema?: string;
  data_source?: "cache" | "live" | "stored";
  mint?: string;
  symbol?: string;
  risk_score?: number | null;
  risk_level?: string | null;
  token?: Record<string, unknown>;
  risk?: {
    status: string;
    score: number | null;
    score_lower_bound?: number | null;
    score_upper_bound?: number | null;
    category?: string | null;
  };
  confidence?: {
    level?: string | null;
    score?: number | null;
    version?: string;
  };
  coverage?: {
    supported_coverage_pct?: number | null;
    intended_scope_coverage_pct?: number | null;
    missing_signals?: string[];
    unsupported_signals?: string[];
  };
  signals?: Record<string, unknown>[];
  timestamps?: Record<string, unknown>;
  methodology?: Record<string, unknown>;
}

export interface CurveCheckEventsReport {
  api_version: string;
  mint: string;
  total: number;
  limit: number;
  offset: number;
  items: Record<string, unknown>[];
  note?: string;
}

function resolveApiKey(explicit?: string): string {
  return (explicit || process.env.CURVECHECK_API_KEY || "").trim();
}

/**
 * Fetches an explainable 12-signal Solana / pump.fun token risk report from CurveCheck.
 * Uses GET /api/v1/tokens/{mint}/risk when an API key is configured, or falls back
 * to the keyless GET /api/check/{mint} endpoint.
 */
export async function fetchCurveCheckTokenRisk(
  mint: string,
  options: CurveCheckOptions = {},
): Promise<CurveCheckRiskReport> {
  const cleanMint = mint.trim();
  if (!MINT_RE.test(cleanMint)) {
    throw new Error(`Invalid Solana mint address: ${mint}`);
  }
  const apiKey = resolveApiKey(options.apiKey);
  const qs = apiKey && options.fresh ? "?fresh=1" : "";
  const url = apiKey
    ? `${BASE_URL}/api/v1/tokens/${cleanMint}/risk${qs}`
    : `${BASE_URL}/api/check/${cleanMint}`;
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const response = await fetch(url, { headers });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `CurveCheck API HTTP ${response.status} for ${cleanMint}: ${text.slice(0, 200)}`,
    );
  }
  return (await response.json()) as CurveCheckRiskReport;
}

/**
 * Fetches recorded post-launch Risk Changes (verified vs. inferred) for a Solana token.
 * Requires a CurveCheck API key (free keys available at https://curvecheck.net/account?tab=api).
 */
export async function fetchCurveCheckTokenEvents(
  mint: string,
  options: CurveCheckOptions = {},
): Promise<CurveCheckEventsReport> {
  const cleanMint = mint.trim();
  if (!MINT_RE.test(cleanMint)) {
    throw new Error(`Invalid Solana mint address: ${mint}`);
  }
  const apiKey = resolveApiKey(options.apiKey);
  if (!apiKey) {
    throw new Error(
      "CURVECHECK_API_KEY is required for /api/v1/tokens/{mint}/events (create a free key at https://curvecheck.net/account?tab=api).",
    );
  }
  const limit = Math.max(1, Math.min(200, options.limit ?? 20));
  const response = await fetch(
    `${BASE_URL}/api/v1/tokens/${cleanMint}/events?limit=${limit}`,
    {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
    },
  );
  if (!response.ok) {
    const text = await response.text();
    throw new Error(
      `CurveCheck events API HTTP ${response.status} for ${cleanMint}: ${text.slice(0, 200)}`,
    );
  }
  return (await response.json()) as CurveCheckEventsReport;
}
