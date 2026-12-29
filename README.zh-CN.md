> [!TIP]
> 查看 [Suzi](https://suzi.trade) 🌸，由 SendAI 提供

<div align="center">

# Solana Agent Kit

![SAKCover2](https://github.com/user-attachments/assets/a6072421-8958-4cee-934a-a10ea32ae75e)

[![NPM Downloads](https://img.shields.io/npm/dm/solana-agent-kit?style=for-the-badge)](https://www.npmjs.com/package/solana-agent-kit)
[![GitHub forks](https://img.shields.io/github/forks/sendaifun/solana-agent-kit?style=for-the-badge)](https://github.com/sendaifun/solana-agent-kit/network/members)
[![GitHub License](https://img.shields.io/github/license/sendaifun/solana-agent-kit?style=for-the-badge)](https://github.com/sendaifun/solana-agent-kit/blob/v2/LICENSE)
</div>

<p align="center">[English](README.md) · 简体中文</p>

一个用于将 AI 智能体连接到 Solana 协议的开源工具包。任何使用任意模型的智能体都可以自主执行 60 多种 Solana 操作：

- 交易代币
- 发行新代币
- 借出资产
- 发送压缩空投
- 执行 Blinks
- 在 AMM 上发行代币
- 跨链桥接代币
- 以及更多功能

无论是旧金山的 AI 研究者，还是熟悉加密行业的构建者，都可以把任意模型训练的智能体无缝接入 Solana。

[![Run on Repl.it](https://replit.com/badge/github/sendaifun/solana-agent-kit)](https://replit.com/@sendaifun/Solana-Agent-Kit)
> Replit 模板由 [Arpit Singh](https://github.com/The-x-35) 创建。

## 🔧 区块链核心功能

| 类别 | 能力 |
| --- | --- |
| 代币操作 | 部署 SPL 代币、转账、余额查询、SOL 质押、Light Protocol/Helius ZK 压缩空投、Wormhole 跨链 |
| NFT（3.Land） | 创建集合、铸造并自动上架、使用任意 SPL 代币出售 |
| NFT（Metaplex） | 部署集合、铸造 NFT、管理元数据、设置版税 |
| DeFi | Jupiter 兑换、PumpPortal、Raydium CPMM/CLMM/AMMv4、Orca Whirlpool、Meteora、OpenBook、Jito Bundles、Pyth、Drift、deBridge 和 Wormhole |
| Solana Blinks | Lulo 借贷、Arcade 游戏、JupSOL 质押、Solayer sSOL 质押 |
| 非金融操作 | 使用 Gib Work 注册赏金 |
| 市场数据 | CoinGecko Pro、实时价格、热门代币与池、涨幅榜、代币信息和最新池追踪 |

## 🤖 AI 集成功能

- **LangChain**：提供可直接使用的区块链工具、React 自主智能体、持久化记忆和流式响应。
- **Vercel AI SDK**：框架无关的智能体集成和快速初始化。
- **自主模式**：交互式聊天、自主执行、可配置动作间隔，以及内置错误处理和恢复。
- **AI 工具**：DALL·E NFT 艺术生成、自然语言区块链命令、价格预言机和自动决策。

## 📃 文档

完整文档位于 [docs.sendai.fun](https://docs.sendai.fun/v0/introduction)。

## 为什么构建 V2 以及为什么升级

Solana Agent Kit V2 是 V1 的重大升级。请阅读 [迁移指南](./MIGRATING.md) 了解变化。

## 📦 核心安装

```bash
npm install solana-agent-kit
```

## 📦 插件安装

可以只安装需要的插件，也可以全部安装：

1. Token 插件（`@solana-agent-kit/plugin-token`）支持 SPL 代币转账、兑换、跨链和 Rug 检查。
2. NFT 插件（`@solana-agent-kit/plugin-nft`）支持 Metaplex NFT 铸造、上架和元数据。
3. DeFi 插件（`@solana-agent-kit/plugin-defi`）支持质押、借贷、现货和永续交易。
4. Misc 插件（`@solana-agent-kit/plugin-misc`）支持空投、价格、CoinGecko 代币信息和域名注册。
5. Blinks 插件（`@solana-agent-kit/plugin-blinks`）支持 Solana Blinks 操作。

```bash
npm install @solana-agent-kit/plugin-token @solana-agent-kit/plugin-nft @solana-agent-kit/plugin-defi @solana-agent-kit/plugin-misc @solana-agent-kit/plugin-blinks
```

## 快速开始

初始化钱包接口和带插件的智能体：

```typescript
import { SolanaAgentKit, createVercelAITools, KeypairWallet } from "solana-agent-kit";
import TokenPlugin from "@solana-agent-kit/plugin-token";
import NFTPlugin from "@solana-agent-kit/plugin-nft";
import DefiPlugin from "@solana-agent-kit/plugin-defi";
import MiscPlugin from "@solana-agent-kit/plugin-misc";
import BlinksPlugin from "@solana-agent-kit/plugin-blinks";

const keyPair = Keypair.fromSecretKey(bs58.decode("YOUR_SECRET_KEY"))
const wallet = new KeypairWallet(keyPair)

const agent = new SolanaAgentKit(
  wallet,
  "YOUR_RPC_URL",
  { OPENAI_API_KEY: "YOUR_OPENAI_API_KEY" }
)
  .use(TokenPlugin)
  .use(NFTPlugin)
  .use(DefiPlugin)
  .use(MiscPlugin)
  .use(BlinksPlugin);

const tools = createVercelAITools(agent, agent.actions);
```

也可以使用 Solana wallet adapter 提供的嵌入式钱包接口。示例中的密钥、RPC 和 API key 都是占位符，请通过安全的环境变量提供。

## 工具使用示例

### 发行新代币

```typescript
const result = await agent.methods.deployToken(
  agent,
  "my ai token",
  "uri",
  "token",
  9,
  { mintAuthority: null, freezeAuthority: null, updateAuthority: undefined, isMutable: false },
  1000000
);

console.log("Token Mint Address:", result.mint.toString());
```

### 兑换代币

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.trade(
  agent,
  new PublicKey("target-token-mint"),
  100,
  new PublicKey("source-token-mint"),
  300
);
```

### 借出代币

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.lendAssets(
  agent,
  100
);
```

### 质押 SOL

```typescript
const signature = await agent.methods.stakeWithJup(
  agent,
  1
);
```

### 从 Pyth 获取价格

```typescript
const priceFeedID = await agent.methods.fetchPythPriceFeedID("SOL");
const price = await agent.methods.fetchPythPrice(priceFeedID);
console.log("Price of SOL/USD:", price);
```

### 获取 CoinGecko 价格数据

```typescript
const priceData = await agent.methods.getTokenPriceData([
  "So11111111111111111111111111111111111111112",
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
]);
console.log("Token prices:", priceData);
```

### 获取热门代币和池

```typescript
const trendingTokens = await agent.methods.getTrendingTokens();
const latestPools = await agent.methods.getLatestPools();
const trendingPools = await agent.methods.getTrendingPools("24h");
```

## 环境变量和安全

使用 OKX DEX 集成时需要配置 `OKX_API_KEY`、`OKX_SECRET_KEY`、`OKX_API_PASSPHRASE`、`OKX_PROJECT_ID`、`RPC_URL`、`SOLANA_PRIVATE_KEY` 和 `SOLANA_WALLET_ADDRESS`。请从 [OKX Developer Portal](https://www.okx.com/web3/build/dev-portal) 获取 API key。任何私钥都只能保存在受保护的运行环境中，绝不要提交到仓库或公开聊天。

## 示例

仓库包含 `examples/agent-kit-langgraph`，展示使用 LangGraph 构建多智能体系统，包括通用问答、转账/兑换、只读链上查询、路由管理和类型安全的 TypeScript 实现。

## 依赖

- `@solana/web3.js`
- `@solana/spl-token`
- `@metaplex-foundation/digital-asset-standard-api`
- `@metaplex-foundation/mpl-token-metadata`
- `@metaplex-foundation/mpl-core`
- `@metaplex-foundation/umi`
- `@lightprotocol/compressed-token`
- `@lightprotocol/stateless.js`
- `@coingecko/sdk`

## 贡献

欢迎提交 Pull Request。请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解详细规范。

## 许可证

Apache-2 License

## 安全

本工具会使用用户提供的钱包生成、签名并发送交易。请始终在安全环境中运行，并且永远不要分享私钥。

## 归属

系统提示词逻辑改编自 Coinbase AgentKit（Apache 2.0）。
