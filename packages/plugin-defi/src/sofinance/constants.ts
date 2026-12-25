/**
 * Public hosted SoFinance Streamable HTTP MCP endpoint.
 * Read-only tools require no authentication token and no private key.
 */
export const SOFINANCE_MCP_URL = "https://sofinancelab.xyz/api/mcp";

/**
 * Default HTTP headers for SoFinance Streamable HTTP JSON-RPC requests.
 */
export const SOFINANCE_MCP_HEADERS: Record<string, string> = {
  "Content-Type": "application/json",
  Accept: "application/json, text/event-stream",
};
