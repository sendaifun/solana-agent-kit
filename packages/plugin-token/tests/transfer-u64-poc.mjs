// POC: solana-agent-kit v2.0.10 tools/transfer.ts 金额缺陷动态复现（编码层实测，无真链）
// 运行: cd /tmp/solkit/node_modules/solana-agent-kit && node poc.mjs
import { SystemProgram, Transaction, PublicKey } from "@solana/web3.js";
import { createTransferInstruction } from "@solana/spl-token";

const from = PublicKey.default, to = PublicKey.default;

console.log("=== P1: SOL 浮点 lamports（transfer.ts L35: amount * LAMPORTS_PER_SOL）===");
for (const amt of [0.1, 1.5, 0.0000000005, 0.0000000007]) {
  const prod = amt * 1000000000;
  console.log(`amount=${amt} → lamports=${prod} | 非整数=${!Number.isInteger(prod)}`);
}

console.log("\n=== P2: SystemProgram 编码层接受非整数吗 ===");
try {
  const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: from, toPubkey: to, lamports: 100000000.00000001 }));
  console.log("lamports=100000000.00000001 → 接受, instruction data hex=", tx.instructions[0].data.toString("hex"));
} catch (e) {
  console.log("THROW:", String(e.message).slice(0, 120));
}

console.log("\n=== P3: SPL u64 非整数（decimals=0 token + LLM 给 1.5）===");
try {
  createTransferInstruction(from, to, from, 1.5);
  console.log("1.5 → u64: 接受");
} catch (e) {
  console.log("1.5 → u64: THROW", String(e.message).slice(0, 140));
}

console.log("\n=== P4: 大数精度灾难（18-decimals token > 2^53）===");
function exactUnits(s, dec) { // 精确十进制 → 最小单位 BigInt
  const [i, f = ""] = s.split(".");
  return BigInt(i + (f + "0".repeat(dec)).slice(0, dec));
}
for (const [s, dec] of [["1000000", 18], ["123456.789", 18], ["999999.999", 18]]) {
  const prod = Number(s) * Math.pow(10, dec);
  const exact = exactUnits(s, dec);
  let errLine;
  if (!Number.isInteger(prod)) {
    errLine = `JS=${prod} → 非整数 → 编码层 THROW（同 P3，agent 崩溃）`;
  } else {
    const doubleTrue = BigInt(prod); // double 的精确整数值（不经二次舍入）
    const err = doubleTrue - exact;
    errLine = `JS=${prod} | double 真值=${doubleTrue} | 精确=${exact} | 误差=${err === 0n ? 0 : (err > 0n ? "+" : "") + err} 最小单位（=${Number(err) / Math.pow(10, dec)} token）`;
  }
  console.log(`${s} * 10^${dec}: ${errLine}`);
}

console.log("\n=== P6: u64 溢出（amount×10^decimals > 2^64-1，createTransferInstruction 行为）===");
const U64MAX = 18446744073709551615n;
for (const [amt, dec] of [[1e15, 6], [1e15, 9]]) {
  const prod = amt * Math.pow(10, dec);
  console.log(`amount=${amt}, decimals=${dec} → ${prod} | >u64max=${prod > Number(U64MAX)}`);
  try {
    createTransferInstruction(from, to, from, prod);
    console.log("  → 编码层: 接受");
  } catch (e) {
    console.log("  → 编码层 THROW:", String(e.message).slice(0, 100));
  }
}

console.log("\n=== P5: schema 无上限/无整数约束（z.number().positive()）===");
console.log("schema {to:min32, amount:positive, mint:optional} — 无 max / 无 integer / 无余额对账：LLM 幻觉 1e15 直接进签名层");
