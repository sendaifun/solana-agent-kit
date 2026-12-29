[English](./README.md) | 简体中文

> [!TIP]
> 查看 SendAI 出品的 [Suzi](https://suzi.trade) 🌸


<div align="center">

# Solana Agent Kit

![SAKCover2](https://github.com/user-attachments/assets/a6072421-8958-4cee-934a-a10ea32ae75e)

[![NPM Downloads](https://img.shields.io/npm/dm/solana-agent-kit?style=for-the-badge)](https://www.npmjs.com/package/solana-agent-kit)
[![GitHub forks](https://img.shields.io/github/forks/sendaifun/solana-agent-kit?style=for-the-badge)](https://github.com/sendaifun/solana-agent-kit/network/members)
[![GitHub License](https://img.shields.io/github/license/sendaifun/solana-agent-kit?style=for-the-badge)](https://github.com/sendaifun/solana-agent-kit/blob/v2/LICENSE)
</div>

一个用于将 AI 智能体连接到 Solana 协议的开源工具包。现在，任何智能体、使用任何模型，都可以自主执行 60 多种 Solana 操作：

- 交易代币
- 发行新代币
- 借出资产
- 发送压缩空投
- 执行 blinks
- 在 AMM 上发行代币
- 跨链桥接代币
- 以及更多……

无论你是旧金山的 AI 研究员，还是加密原生开发者，都可以将使用任意模型训练的 AI 智能体无缝集成到 Solana。

[![Run on Repl.it](https://replit.com/badge/github/sendaifun/solana-agent-kit)](https://replit.com/@sendaifun/Solana-Agent-Kit)
> Replit 模板由 [Arpit Singh](https://github.com/The-x-35) 创建

## 🔧 核心区块链功能

- **代币操作**
  - 通过 Metaplex 部署 SPL 代币
  - 转移资产
  - 查询余额
  - 质押 SOL
  - 通过 Light Protocol 和 Helius 发送 ZK 压缩空投
  - 通过 Wormhole 跨链桥接代币
- **3.Land 上的 NFT**
  - 创建你自己的集合
  - 创建 NFT 并自动上架到 3.land
  - 以任意 SPL 代币挂单出售你的 NFT
- **通过 Metaplex 管理 NFT**
  - 部署集合
  - 铸造 NFT
  - 管理元数据
  - 配置版税

- **DeFi 集成**
  - Jupiter Exchange 兑换
  - 通过 PumpPortal 在 Pump 上发行
  - Raydium 流动性池创建（CPMM、CLMM、AMMv4）
  - Orca Whirlpool 集成
  - Manifest 市场创建与限价单
  - Meteora Dynamic AMM、DLMM 池与 Alpha Vault
  - Openbook 市场创建
  - 注册与解析 SNS
  - Jito Bundles
  - Pyth 价格源，用于获取资产价格
  - 注册/解析 Alldomains
  - 通过 Adrena Protocol 进行永续合约交易
  - Drift Vault、永续合约、借贷
  - 通过 deBridge DLN 跨链桥接
  - 通过 Wormhole 跨链桥接

- **Solana Blinks**
   - 通过 Lulo 借贷（USDC 最佳 APR）
   - Send Arcade 游戏
   - JupSOL 质押
   - Solayer SOL (sSOL) 质押

- **非金融类操作**
  - 通过 Gib Work 注册赏金

- **行情数据集成**
  - CoinGecko Pro API 集成
  - 实时代币价格数据
  - 热门代币与资金池
  - 涨幅榜分析
  - 代币信息查询
  - 最新资金池追踪

**主要协议集成一览**

| 协议 | 类别 | 功能 |
| --- | --- | --- |
| Metaplex | NFT | 集合部署、NFT 铸造、元数据与版税配置 |
| 3.Land | NFT | 创建集合、铸造 NFT 并自动上架、以 SPL 代币挂单出售 |
| Jupiter | DeFi | 代币兑换 |
| PumpPortal (Pump) | DeFi | 代币发行 |
| Raydium | DeFi | 流动性池创建（CPMM、CLMM、AMMv4） |
| Orca | DeFi | Whirlpool 集成 |
| Manifest | DeFi | 市场创建与限价单 |
| Meteora | DeFi | Dynamic AMM、DLMM 池与 Alpha Vault |
| Openbook | DeFi | 市场创建 |
| Adrena Protocol | DeFi | 永续合约交易 |
| Drift | DeFi | Vault、永续合约、借贷 |
| Voltr | DeFi | Vault 头寸查询、策略存入与取出 |
| deBridge DLN | 跨链桥 | 跨链代币转移 |
| Wormhole | 跨链桥 | 跨链代币桥接 |
| SNS | 域名 | 注册与解析 |
| Alldomains | 域名 | 注册与解析 |
| Jito | 质押 / Bundles | Jito Bundles |
| Pyth | 行情 | 获取资产价格源 |
| Switchboard | 行情 | 模拟价格源 |
| CoinGecko Pro | 行情数据 | 代币价格、热门代币与资金池、涨幅榜、代币信息 |
| Allora | 行情数据 | 价格推断与主题推理 |
| Sanctum | 流动性质押 | LST 价格、APY、TVL、流动性池与兑换 |
| Lulo | Blinks | 借贷（USDC 最佳 APR） |
| Send Arcade | Blinks | 游戏 |
| JupSOL | Blinks | 质押 |
| Solayer | Blinks | 质押 sSOL |
| Light Protocol / Helius | 代币 | ZK 压缩空投 |
| Gib Work | 非金融 | 注册赏金 |
| OKX DEX | DeFi | 链上数据与 DEX 集成（需配置环境变量） |

## 🤖 AI 集成功能

- **LangChain 集成**
  - 可直接使用的 LangChain 区块链操作工具
  - 基于 React 框架的自主智能体支持
  - 用于持久交互的记忆管理
  - 用于实时反馈的流式响应

- **Vercel AI SDK 集成**
  - 用于 AI 智能体集成的 Vercel AI SDK
  - 不依赖特定框架
  - 快速、简单的工具包配置

- **自主模式**
  - 交互式聊天模式，引导式操作
  - 自主模式，可独立执行智能体操作
  - 可配置的操作间隔
  - 内置错误处理与恢复

- **AI 工具**
  - 集成 DALL-E，用于生成 NFT 艺术品
  - 区块链命令的自然语言处理
  - 集成价格源，用于市场分析
  - 自动化决策能力

## 📃 文档

完整文档请访问 [docs.sendai.fun](https://docs.sendai.fun/v0/introduction)

## 为什么构建 V2，以及为什么要升级？

Solana Agent Kit V2 是相较 V1 的重大升级，了解原因请参阅我们的[迁移指南](./MIGRATING.md)

## 📦 核心安装

```bash
npm install solana-agent-kit
```

## 📦 插件安装

你可以选择安装下面列出的任意插件，也可以全部安装，以体验 Solana Agent Kit 的完整能力。

1. 代币插件（`@solana-agent-kit/plugin-token`）：SPL 代币相关操作，例如转移资产、兑换、桥接和 rug 检查。
2. NFT 插件（`@solana-agent-kit/plugin-nft`）：Metaplex NFT 相关操作，例如铸造、挂单和元数据管理。
3. DeFi 插件（`@solana-agent-kit/plugin-defi`）：Solana 协议的 DeFi 操作，例如质押、借贷和现货与永续合约交易。
4. 杂项插件（`@solana-agent-kit/plugin-misc`）：杂项操作，例如空投、价格源、CoinGecko 代币信息和域名注册。
5. Blinks 插件（`@solana-agent-kit/plugin-blinks`）：Solana 协议的 Blinks 操作，例如街机游戏以及后续更多功能。

```bash
npm install @solana-agent-kit/plugin-token @solana-agent-kit/plugin-nft @solana-agent-kit/plugin-defi @solana-agent-kit/plugin-misc @solana-agent-kit/plugin-blinks
```

## 快速开始

初始化钱包接口并创建带插件的智能体：

```typescript
import { SolanaAgentKit, createVercelAITools, KeypairWallet } from "solana-agent-kit"; // or import createLangchainTools if using langchain or createOpenAITools for OpenAI agents
import TokenPlugin from "@solana-agent-kit/plugin-token";
import NFTPlugin from "@solana-agent-kit/plugin-nft";
import DefiPlugin from "@solana-agent-kit/plugin-defi";
import MiscPlugin from "@solana-agent-kit/plugin-misc";
import BlinksPlugin from "@solana-agent-kit/plugin-blinks";

const keyPair = Keypair.fromSecretKey(bs58.decode("YOUR_SECRET_KEY"))
const wallet = new KeypairWallet(keyPair)

// Initialize with private key and optional RPC URL
const agent = new SolanaAgentKit(
  wallet,
  "YOUR_RPC_URL",
  {
    OPENAI_API_KEY: "YOUR_OPENAI_API_KEY",
  }
) // Add the plugins you would like to use
  .use(TokenPlugin)
  .use(NFTPlugin)
  .use(DefiPlugin)
  .use(MiscPlugin)
  .use(BlinksPlugin);

// Create LangChain tools
const tools = createVercelAITools(agent, agent.actions);
```

你也可以使用 Solana 钱包适配器提供的钱包接口来集成嵌入式钱包。

## 使用 Token、DeFi 及其他插件工具的示例

### 发行新代币

```typescript
const result = await agent.methods.deployToken(
  agent,
  "my ai token", // name
  "uri", // uri
  "token", // symbol
  9, // decimals
  {
    mintAuthority: null, // by default, deployer account
    freezeAuthority: null, // by default, deployer account
    updateAuthority: undefined, // by default, deployer account
    isMutable: false // by default, true
  },
  1000000 // initial supply
);

console.log("Token Mint Address:", result.mint.toString());
```

### 发行 Token2022 新代币

```typescript
const result = await agent.methods.deployToken2022(
  "my ai token 2022", // name
  "uri", // uri
  "token2022", // symbol
  9, // decimals
  {
    mintAuthority: null, // by default, deployer account
    freezeAuthority: null, // by default, deployer account
    updateAuthority: undefined, // by default, deployer account
    isMutable: false // by default, true
  },
  1000000 // initial supply
);

console.log("Token2022 Mint Address:", result.mint.toString());
```

### 在 3Land 创建 NFT 集合
```typescript
const isDevnet = false; // (Optional) if not present TX takes place in Mainnet
const priorityFeeParam = 1000000; // (Optional) if not present the default priority fee will be 50000

 const collectionOpts: CreateCollectionOptions = {
    collectionName: "",
    collectionSymbol: "",
    collectionDescription: "",
    mainImageUrl: ""
  };

const result = await agent.methods.create3LandCollection(
      collectionOpts,
      isDevnet, // (Optional) if not present TX takes place in Mainnet
      priorityFeeParam, //(Optional)
    );
```

### 在 3Land 创建 NFT

使用 3Land 的工具创建 NFT 时，它会自动在 3.land 网站上挂单出售

```typescript
const isDevnet = true; // (Optional) if not present TX takes place in Mainnet
const withPool = true; // (Optional) only present if NFT will be created with a Liquidity Pool for a specific SPL token
const priorityFeeParam = 1000000; // (Optional) if not present the default priority fee will be 50000
const collectionAccount = ""; //hash for the collection
const createItemOptions: CreateSingleOptions = {
  itemName: "",
  sellerFee: 500, //5%
  itemAmount: 100, //total items to be created
  itemSymbol: "",
  itemDescription: "",
  traits: [
    { trait_type: "", value: "" },
  ],
  price: 0, //100000000 == 0.1 sol, can be set to 0 for a free mint
  splHash: "", //present if listing is on a specific SPL token, if not present sale will be on $SOL, must be present if "withPool" is true
  poolName: "", // Only present if "withPool" is true
  mainImageUrl: "",
};
const result = await agent.methods.create3LandSingle(
  {},
  collectionAccount,
  createItemOptions,
  isDevnet, // (Optional) if not present TX takes place in Mainnet
  withPool
  priorityFeeParam, //(Optional)
);
```

### 创建 NFT 集合

```typescript
const collection = await agent.methods.deployCollection(agent, {
  name: "My NFT Collection",
  uri: "https://arweave.net/metadata.json",
  royaltyBasisPoints: 500, // 5%
  creators: [
    {
      address: "creator-wallet-address",
      percentage: 100,
    },
  ],
});
```

### 兑换代币

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.trade(
  agent,
  new PublicKey("target-token-mint"),
  100, // amount
  new PublicKey("source-token-mint"),
  300 // 3% slippage
);
```

### 借出代币

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.lendAssets(
  agent,
  100 // amount of USDC to lend
);
```

### 质押 SOL

```typescript
const signature = await agent.methods.stakeWithJup(
  agent,
  1 // amount in SOL to stake
);
```

### 在 Solayer 上质押 SOL

```typescript
const signature = await agent.methods.stakeWithSolayer(
  agent,
  1 // amount in SOL to stake
);

```

### 通过 ZK 压缩发送 SPL 代币空投

```typescript
import { PublicKey } from "@solana/web3.js";

(async () => {
  console.log(
    "~Airdrop cost estimate:",
    getAirdropCostEstimate(
      1000, // recipients
      30_000 // priority fee in lamports
    )
  );

  const signature = await agent.methods.sendCompressedAirdrop(
    agent,
    new PublicKey("JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"), // mint
    42, // amount per recipient
    9,
    [
      new PublicKey("1nc1nerator11111111111111111111111111111111"),
      // ... add more recipients
    ],
    30_000 // priority fee in lamports
  );
})();
```

### 从 Pyth 获取价格数据

```typescript

const priceFeedID = await agent.methods.fetchPythPriceFeedID("SOL");

const price = await agent.methods.fetchPythPrice(priceFeedID);

console.log("Price of SOL/USD:", price);
```

### 开永续合约多单

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.openPerpTradeLong({
  agent: agent,
  price: 300, // $300 SOL Max price
  collateralAmount: 10, // 10 jitoSOL in
  collateralMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
  leverage: 50000, // x5
  tradeMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
  slippage: 0.3, // 0.3%
});
```

### 平永续合约多单

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.methods.closePerpTradeLong({
  agent: agent,
  price: 200, // $200 SOL price
  tradeMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
});
```

### 关闭空的代币账户

``` typescript

const { signature } = await agent.methods.closeEmptyTokenAccounts(agent);
```

### 创建 Drift 账户

创建一个 Drift 账户并存入初始代币。

```typescript
const result = await agent.methods.createDriftUserAccount(
  agent,
  // amount of token to deposit
  100,
  // token symbol to deposit
  "USDC"
)
```

### 创建 Drift Vault

创建一个 Drift Vault。

```typescript
const signature = await agent.methods.createDriftVault(agent, {
  name: "my-drift-vault",
  marketName: "USDC-SPOT",
  redeemPeriod: 1, // in days
  maxTokens: 100000, // in token units e.g 100000 USDC
  minDepositAmount: 5, // in token units e.g 5 USDC
  managementFee: 1, // 1%
  profitShare: 10, // 10%
  hurdleRate: 5, // 5%
  permissioned: false, // public vault or whitelist
})
```

### 向 Drift Vault 存入代币

向 Drift Vault 存入代币。

```typescript
const signature = await agent.methods.depositIntoDriftVault(agent, 100, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### 向你的 Drift 账户存入代币

向你的 Drift 账户存入代币。

```typescript
const {txSig} = await agent.methods.depositToDriftUserAccount(agent, 100, "USDC")
```

### 推导 Drift Vault 地址

推导 Drift Vault 地址。

```typescript
const vaultPublicKey = await agent.methods.deriveDriftVaultAddress(agent, "my-drift-vault")
```

### 是否拥有 Drift 账户

检查智能体是否拥有 Drift 账户。

```typescript
const {hasAccount, account} = await agent.methods.doesUserHaveDriftAccount(agent)
```

### 获取 Drift 账户信息

获取 Drift 账户信息。

```typescript
const accountInfo = await agent.methods.driftUserAccountInfo(agent)
```

### 从 Drift Vault 申请提现

从 Drift Vault 申请提现。

```typescript
const signature = await agent.methods.requestWithdrawalFromDriftVault(agent, 100, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### 使用 Drift Vault 进行永续合约交易

使用委托给你的 Drift Vault 开一笔永续合约交易。

```typescript
const signature = await agent.methods.tradeUsingDelegatedDriftVault(agent, {
  vault: "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU",
  amount: 500,
  symbol: "SOL",
  action: "long",
  type: "limit",
  price: 180 // Please long limit order at $180/SOL
})
```

### 使用你的 Drift 账户进行永续合约交易

使用你的 Drift 账户开一笔永续合约交易。

```typescript
const signature = await agent.methods.driftPerpTrade(agent, {
  amount: 500,
  symbol: "SOL",
  action: "long",
  type: "limit",
  price: 180 // Please long limit order at $180/SOL
})
```

### 更新 Drift Vault 参数

更新 Drift Vault 参数。

```typescript
const signature = await agent.methods.updateDriftVault(agent, {
  name: "my-drift-vault",
  marketName: "USDC-SPOT",
  redeemPeriod: 1, // in days
  maxTokens: 100000, // in token units e.g 100000 USDC
  minDepositAmount: 5, // in token units e.g 5 USDC
  managementFee: 1, // 1%
  profitShare: 10, // 10%
  hurdleRate: 5, // 5%
  permissioned: false, // public vault or whitelist
})
```

### 从 Drift 账户提现

从你的 Drift 账户提取代币。

```typescript
const {txSig} = await agent.methods.withdrawFromDriftUserAccount(agent, 100, "USDC")
```

### 从 Drift 借款

从 Drift 借入代币。

```typescript
const {txSig} = await agent.methods.withdrawFromDriftUserAccount(agent, 1, "SOL", true)
```

### 偿还 Drift 贷款

偿还 Drift 贷款。

```typescript
const {txSig} = await agent.methods.depositToDriftUserAccount(agent, 1, "SOL", true)
```

### 从 Drift Vault 提现

在赎回期结束后从 Drift Vault 提取代币。

```typescript
const signature = await agent.methods.withdrawFromDriftVault(agent,  "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### 更新 Drift Vault 的委托地址

更新 Drift Vault 被委托到的地址。

```typescript
const signature = await agent.methods.updateDriftVaultDelegate(agent, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU", "new-address")
```

### 获取 Voltr Vault 头寸价值

获取 Voltr Vault 中当前的策略头寸价值与资产总价值。

```typescript
const values = await agent.methods.voltrGetPositionValues(agent, "7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K")
```

### 向 Voltr 策略存入资产

向 Voltr Vault 中的特定策略存入资产。

```typescript
const signature = await agent.methods.voltrDepositStrategy(
  agent,
  new BN("1000000000"), // amount in base units (e.g., 1 USDC = 1000000)
  "7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K", // vault
  "9ZQQYvr4x7AMqd6abVa1f5duGjti5wk1MHsX6hogPsLk"  // strategy
)
```

### 从 Voltr 策略取出资产

从 Voltr Vault 中的特定策略取出资产。

```typescript
const signature = await agent.methods.voltrWithdrawStrategy(
  agent,
  new BN("1000000000"), // amount in base units (e.g., 1 USDC = 1000000)
  "7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K", // vault
  "9ZQQYvr4x7AMqd6abVa1f5duGjti5wk1MHsX6hogPsLk"  // strategy
)
```

### 按 ID 获取 Solana 资产

```typescript
const asset = await agent.methods.getAsset(agent, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### 从 Allora 获取价格推断

从 Allora 的 API 获取指定代币与时间周期的价格

```typescript
const sol5mPrice = await agent.methods.getPriceInference("SOL", "5m");
console.log("5m price inference of SOL/USD:", sol5mPrice);
```

### 列出 Allora 的所有主题

```typescript
const topics = await agent.methods.getAllTopics();
console.log("Allora topics:", topics);
```

### 从 Allora 获取特定主题的推断

```typescript
const inference = await agent.methods.getInferenceByTopicId(42);
console.log("Allora inference for topic 42:", inference);
```

### 模拟 Switchboard 价格源

模拟给定的 Switchboard 价格源。可在[这里](https://ondemand.switchboard.xyz/solana/mainnet)查找或创建价格源。

```typescript
const value = await agent.methods.simulateSwitchboardFeed(
      "9wcBMATS8bGLQ2UcRuYjsRAD7TPqB1CMhqfueBx78Uj2", // TRUMP/USD
      "http://crossbar.switchboard.xyz");;
console.log("Simulation resulted in the following value:", value);

### 通过 deBridge 跨链桥接

Solana Agent Kit 支持使用 deBridge 的 DLN 协议进行跨链代币转移。使用方法如下：

1. 检查支持的链：
```typescript
const chains = await agent.methods.getDebridgeSupportedChains();
console.log("Available chains:", chains);
// Example output: { chains: [{ chainId: "1", chainName: "Ethereum" }, { chainId: "7565164", chainName: "Solana" }] }
```

2. 获取可用代币（可选）：
```typescript
const tokens = await agent.methods.getDebridgeTokensInfo("1", "USDC"); // Search for USDC on Ethereum
console.log("Available tokens:", tokens);
// Shows tokens matching 'USDC' on the specified chain
```

3. 创建桥接订单（SOL -> ETH）：
```typescript
const orderInput = {
  srcChainId: "7565164", // Solana
  srcChainTokenIn: "11111111111111111111111111111111", // Native SOL
  srcChainTokenInAmount: "1000000000", // 1 SOL (9 decimals)
  dstChainId: "1", // Ethereum
  dstChainTokenOut: "0x0000000000000000000000000000000000000000", // ETH
  dstChainTokenOutRecipient: "0x23C279e58ddF1018C3B9D0C224534fA2a83fb1d2" // ETH recipient
};

const order = await agent.methods.createDebridgeOrder(orderInput);
console.log("Order created:", order);
// Contains transaction data and estimated amounts
```

4. 执行桥接订单：
```typescript
const signature = await agent.methods.executeDebridgeOrder(order.tx.data);
console.log("Bridge transaction sent:", signature);
```

5. 检查桥接状态：
```typescript
const status = await agent.methods.checkDebridgeTransactionStatus(signature);
console.log("Bridge status:", status);
// Shows current status: Created, Fulfilled, etc.
```

注意：在链之间进行桥接时：
- 到 Solana：收款人和代币 mint 使用 base58 地址
- 从 Solana 出：收款人使用 EVM 地址，代币使用 ERC-20 格式
- 执行桥接交易前，请务必核实地址与金额

### 从 CoinGecko 获取代币价格数据

```typescript
const priceData = await agent.methods.getTokenPriceData([
  "So11111111111111111111111111111111111111112", // SOL
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"  // USDC
]);
console.log("Token prices:", priceData);
```

### 获取热门代币

```typescript
const trendingTokens = await agent.methods.getTrendingTokens();
console.log("Trending tokens:", trendingTokens);
```

### 获取最新资金池

```typescript
const latestPools = await agent.methods.getLatestPools();
console.log("Latest pools:", latestPools);
```

### 获取代币信息

```typescript
const tokenInfo = await agent.methods.getTokenInfo("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
console.log("Token info:", tokenInfo);
```

### 获取涨幅榜

```typescript
const topGainers = await agent.methods.getTopGainers("24h", "all");
console.log("Top gainers:", topGainers);
```

### 获取热门资金池

```typescript
const trendingPools = await agent.methods.getTrendingPools("24h");
console.log("Trending pools:", trendingPools);
```

### 解析指令数据

```typescript
const parsedData = await agent.methods.parseInstruction(
  "<programId>",
  "<instructionData>" // base64
)

console.log("parsed data:", parsedData)
```

### 解析指令数据

```typescript
const parsedData = await agent.methods.parseAccount(
  "<programId>",
  "<accountData>" // base64
)

console.log("parsed data:", parsedData)
```

### 获取 Sanctum LST 价格

```typescript
const prices = await agent.methods.getSanctumLSTPrice([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1",
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('prices', prices)
```

### 获取 Sanctum LST APY

```typescript
const apys = await agent.methods.getSanctumLSTAPY([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1",
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('apys', apys)
```

### 获取 Sanctum LST TVL

```typescript
const tvls = await agent.methods.getSanctumLSTTVL([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1",
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('tvls', tvls)
```

### 获取 Sanctum 拥有的 LST

```typescript
const lsts = await agent.methods.getSanctumOwnedLST()

console.log('lsts', lsts)
```

### 向 Sanctum Infinite Pool 添加流动性

```typescript
const txId = await agent.methods.addSanctumLiquidity(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000
)

console.log('txId', txId)
```

### 从 Sanctum Infinite Pool 移除流动性

```typescript
const txId = await agent.methods.removeSanctumLiquidity(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000
)

console.log('txId', txId)
```

### 兑换 Sanctum LST

```typescript
const txId = await agent.methods.swapSanctumLST(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000,
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
)

console.log('txId', txId)
```


### 获取链上数据

注意：要使用 OKX DEX 集成，你需要配置以下环境变量：从 [OKX Developer Portal] (https://www.okx.com/web3/build/dev-portal) 获取 OKX API 密钥
- `OKX_API_KEY`
- `OKX_SECRET_KEY`
- `OKX_API_PASSPHRASE`
- `OKX_PROJECT_ID`
- `RPC_URL`
- `SOLANA_PRIVATE_KEY`
- `SOLANA_WALLET_ADDRESS`

## 示例

### LangGraph 多智能体系统

本仓库包含一个使用 LangGraph 和 Solana Agent Kit 构建多智能体系统的高级示例，位于 `examples/agent-kit-langgraph`，该示例演示了：

- 使用 LangGraph 的 StateGraph 构建的多智能体架构
- 针对不同任务的专用智能体：
  - 通用智能体，处理基础查询
  - Transfer/Swap 智能体，处理交易操作
  - Read 智能体，处理区块链数据查询
  - Manager 智能体，负责路由与编排
- 完全类型化的 TypeScript 实现
- 基于环境的配置

查看 [LangGraph 示例](examples/agent-kit-langgraph)，了解高级 Solana 智能体系统的完整实现。

## 依赖

本工具包依赖以下关键的 Solana 与 Metaplex 库：

- @solana/web3.js
- @solana/spl-token
- @metaplex-foundation/digital-asset-standard-api
- @metaplex-foundation/mpl-token-metadata
- @metaplex-foundation/mpl-core
- @metaplex-foundation/umi
- @lightprotocol/compressed-token
- @lightprotocol/stateless.js
- @coingecko/sdk

## 贡献

欢迎贡献！请随时提交 Pull Request。
有关如何为本项目做出贡献的详细指南，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 贡献者

<a href="https://github.com/sendaifun/solana-agent-kit/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=sendaifun/solana-agent-kit" />
</a>

## Star 历史

[![Star History Chart](https://api.star-history.com/svg?repos=sendaifun/solana-agent-kit&type=Date)](https://star-history.com/#sendaifun/solana-agent-kit&Date)

## 许可证

Apache-2 License

## 资助

如果你想向开源社区回馈代币或进行捐赠 —— The Public Solana Agent Kit Treasury 地址：

Solana Network : EKHTbXpsm6YDgJzMkFxNU1LNXeWcUW7Ezf8mjUNQQ4Pa

## 安全

本工具包使用所提供的钱包进行交易生成、签名与发送。请务必在安全的环境中使用，并且永远不要分享你的私钥。

## 致谢

系统提示词逻辑改编自 Coinbase AgentKit（Apache 2.0）
