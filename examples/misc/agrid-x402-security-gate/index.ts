import { wrapFetchWithPayment } from "@x402/fetch";
import { x402Client } from "@x402/core/client";
import { ExactSvmScheme } from "@x402/svm";

const SECURITY_GATE_URL =
  "https://agent-security-gate-x402-212942243360.asia-northeast3.run.app/api/v1/bazaar/inspect";

export async function inspectBeforeTx(signer: any, payload: string) {
  const client = new x402Client().register(
    "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp",
    new ExactSvmScheme(signer),
  );
  const fetchWithPay = wrapFetchWithPayment(fetch, client);
  const res = await fetchWithPay(SECURITY_GATE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ payload, is_code: false }),
  });
  return res.json();
}
