import {
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAccount,
  getAssociatedTokenAddress,
  getMint,
} from "@solana/spl-token";
import { type PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { type SolanaAgentKit, signOrSendTX } from "solana-agent-kit";

/**
 * Transfer SOL or SPL tokens to a recipient
 * @param agent SolanaAgentKit instance
 * @param to Recipient's public key
 * @param amount Amount to transfer
 * @param mint Optional mint address for SPL tokens
 * @returns Transaction signature
 */
/**
 * Maximum value representable by u64 (on-chain amount type).
 */
const MAX_U64 = 18446744073709551615n;

/**
 * Convert a human-readable token amount to on-chain base units as a safe integer.
 *
 * Why: `amount` arrives from an LLM/tool-call layer as a JS number. Multiplying
 * by 10^decimals (or LAMPORTS_PER_SOL) can (a) produce a non-integer that the
 * encoding layer rejects with an unhandled RangeError, or (b) silently exceed
 * 2^53 / u64 and wrap around, signing a transaction whose amount differs from
 * the requested one. Fail loudly instead.
 */
export function toBaseUnits(amount: number, decimals: number): bigint {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error(
      `Invalid amount: ${amount}. Amount must be a positive finite number.`,
    );
  }
  const units = amount * Math.pow(10, decimals);
  if (!Number.isInteger(units)) {
    throw new Error(
      `Amount ${amount} does not resolve to an integer number of base units ` +
        `for a ${decimals}-decimal token (got ${units}). Use at most ` +
        `${decimals} fractional digits.`,
    );
  }
  if (units > Number.MAX_SAFE_INTEGER) {
    throw new Error(
      `Amount ${amount} exceeds the precision-safe range for a ` +
        `${decimals}-decimal token (${units} > 2^53-1 base units). ` +
        `Floating-point scaling would corrupt the on-chain amount.`,
    );
  }
  const unitsBig = BigInt(units);
  if (unitsBig > MAX_U64) {
    throw new Error(
      `Amount ${amount} exceeds the u64 on-chain maximum for a ` +
        `${decimals}-decimal token. Rejecting instead of silently wrapping.`,
    );
  }
  return unitsBig;
}

export async function transfer(
  agent: SolanaAgentKit,
  to: PublicKey,
  amount: number,
  mint?: PublicKey,
): Promise<Awaited<ReturnType<typeof signOrSendTX>>> {
  try {
    let tx: Awaited<ReturnType<typeof signOrSendTX>>;

    if (!mint) {
      // Transfer native SOL
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: agent.wallet.publicKey,
          toPubkey: to,
          lamports: toBaseUnits(amount, 9),
        }),
      );

      const { blockhash } = await agent.connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;

      tx = await signOrSendTX(agent, transaction.instructions);
    } else {
      const transaction = new Transaction();
      // Transfer SPL token
      const fromAta = await getAssociatedTokenAddress(
        mint,
        agent.wallet.publicKey,
      );
      const toAta = await getAssociatedTokenAddress(mint, to);

      try {
        await getAccount(agent.connection, toAta);
      } catch {
        // Error is thrown if the tokenAccount doesn't exist
        transaction.add(
          createAssociatedTokenAccountInstruction(
            agent.wallet.publicKey,
            toAta,
            to,
            mint,
          ),
        );
      }

      // Get mint info to determine decimals
      const mintInfo = await getMint(agent.connection, mint);
      const adjustedAmount = toBaseUnits(amount, mintInfo.decimals);

      transaction.add(
        createTransferInstruction(
          fromAta,
          toAta,
          agent.wallet.publicKey,
          adjustedAmount,
        ),
      );

      const { blockhash } = await agent.connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;

      tx = await signOrSendTX(agent, transaction.instructions);
    }

    return tx;
  } catch (error: any) {
    throw new Error(`Transfer failed: ${error.message}`);
  }
}
