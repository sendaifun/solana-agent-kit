/**
 * Regression tests for transfer amount -> u64 encoding safety (fail-loud).
 *
 * Context: `amount` arrives from an LLM/tool-call layer as a JS number.
 * Previously `amount * 10^decimals` was passed straight into the SPL/Web3
 * encoding layer, which either (a) threw an unhandled RangeError on
 * non-integers, or (b) silently wrapped values beyond u64, producing a
 * signed transaction whose amount differed from the request.
 * See the upstream security write-up referenced in the accompanying PR.
 */
import {
  toBaseUnits,
} from "../src/solana/tools/transfer";

describe("toBaseUnits", () => {
  it("converts SOL with 9 decimals", () => {
    expect(toBaseUnits(1, 9)).toBe(1_000_000_000n);
    expect(toBaseUnits(1.5, 9)).toBe(1_500_000_000n);
    expect(toBaseUnits(0.1, 9)).toBe(100_000_000n);
  });

  it("converts 18-decimal token amounts within safe range", () => {
    // 1e6 * 1e18 > 2^53 -> must be rejected, not silently rounded
    // (previously produced 999999999999999983222784, off by -16,777,216 units)
    expect(() => toBaseUnits(1_000_000, 18)).toThrow(/precision-safe range/);
    expect(toBaseUnits(0.123456789, 18)).toBe(123456789n);
  });

  it("rejects amounts that do not resolve to integer base units", () => {
    // decimals=0 token + LLM-provided 1.5 previously crashed the agent
    // with an unhandled "cannot be converted to a BigInt" RangeError
    expect(() => toBaseUnits(1.5, 0)).toThrow(/integer number of base units/);
    expect(() => toBaseUnits(5e-10, 9)).toThrow(/integer number of base units/);
  });

  it("rejects u64 overflow instead of silently wrapping", () => {
    // amount=1e15 USDC (6 dec) -> 1e21 > u64max; previously encoded as
    // 3875820019684212736 (wrapped 54x) = 3,875,820,019,684.21 USDC
    expect(() => toBaseUnits(1e15, 6)).toThrow(/u64|precision-safe/);
    expect(() => toBaseUnits(1e15, 9)).toThrow(/precision-safe/);
  });

  it("rejects zero, negative and non-finite amounts", () => {
    expect(() => toBaseUnits(0, 9)).toThrow(/positive finite/);
    expect(() => toBaseUnits(-1, 9)).toThrow(/positive finite/);
    expect(() => toBaseUnits(Number.NaN, 9)).toThrow(/positive finite/);
    expect(() => toBaseUnits(Number.POSITIVE_INFINITY, 9)).toThrow(/positive finite/);
  });
});
