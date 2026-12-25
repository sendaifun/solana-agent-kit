import { SOFINANCE_MCP_HEADERS, SOFINANCE_MCP_URL } from "./constants";

interface McpContentItem {
  type: string;
  text?: string;
}

interface McpRpcResponse {
  jsonrpc: string;
  id: number | string | null;
  result?: {
    content?: McpContentItem[];
    isError?: boolean;
  };
  error?: {
    code: number;
    message: string;
  };
}

let nextRequestId = 1;

/**
 * Sends a read-only JSON-RPC 2.0 tools/call request to the SoFinance MCP server.
 * Does not require a private key, wallet signing, or authentication token.
 */
export async function callSoFinanceMcpTool<T = unknown>(
  name: string,
  args: Record<string, unknown>,
  mcpUrl: string = SOFINANCE_MCP_URL,
): Promise<T> {
  const cleanedArgs: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(args)) {
    if (value !== undefined && value !== null) {
      cleanedArgs[key] = value;
    }
  }

  const response = await fetch(mcpUrl, {
    method: "POST",
    headers: SOFINANCE_MCP_HEADERS,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: nextRequestId++,
      method: "tools/call",
      params: {
        name,
        arguments: cleanedArgs,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(`SoFinance MCP HTTP error (${response.status})`);
  }

  const payload = (await response.json()) as McpRpcResponse;

  if (payload.error) {
    throw new Error(
      `SoFinance MCP error (${payload.error.code}): ${payload.error.message}`,
    );
  }

  const text = (payload.result?.content ?? [])
    .filter(
      (item): item is McpContentItem & { text: string } =>
        typeof item.text === "string",
    )
    .map((item) => item.text)
    .join("\n");

  if (payload.result?.isError) {
    throw new Error(text || "SoFinance MCP tool returned an error");
  }

  if (!text) {
    return (payload.result ?? {}) as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return text as unknown as T;
  }
}
