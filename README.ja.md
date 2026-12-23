<div align="center">

# Solana Agent Kit

![SAKCover2](https://github.com/user-attachments/assets/a6072421-8958-4cee-934a-a10ea32ae75e)

![NPM Downloads](https://img.shields.io/npm/dm/solana-agent-kit?style=for-the-badge)
![GitHub forks](https://img.shields.io/github/forks/sendaifun/solana-agent-kit?style=for-the-badge)
![GitHub License](https://img.shields.io/github/license/sendaifun/solana-agent-kit?style=for-the-badge)

</div>

AI エージェントを Solana プロトコルへつなぐオープンソースツールキット。いま任意のエージェントが任意のモデルで 60+ の Solana アクションを自律的に実行できる：

- トークンの取引
- 新トークンの発行
- 資産の貸付
- 圧縮エアドロップの送信
- blink の実行
- AMM 上でのトークン発行
- チェーン間でのトークンブリッジ
- そのほか…

SF 系の AI 研究家でも暗号資産ネイティブのビルダーでも、どのモデルで訓練した AI エージェントでも Solana とシームレスに統合できる。

[![Run on Repl.it](https://replit.com/badge/github/sendaifun/solana-agent-kit)](https://replit.com/@sendaifun/Solana-Agent-Kit)
> Replit テンプレート作成：[Arpit Singh](https://github.com/The-x-35)

## 🔧 コアブロックチェーン機能

- **トークン操作**
  - Metaplex による SPL トークンのデプロイ
  - 資産の転送
  - 残高チェック
  - SOL のステーク
  - Light Protocol と Helius による Zk 圧縮エアドロップ
  - Wormhole を使うチェーン間トークンブリッジ
- **3.Land 上の NFT**
  - 独自コレクションの作成
  - NFT 作成と 3.land への自動リスティング
  - 任意の SPL トークンでの NFT 販売リスティング
- **Metaplex 経由の NFT 管理**
  - コレクションのデプロイ
  - NFT ミント
  - メタデータ管理
  - ロイヤルティ設定

- **DeFi 統合**
  - Jupiter Exchange スワップ
  - PumpPortal 経由の Pump 発行
  - Raydium プール作成（CPMM、CLMM、AMMv4）
  - Orca Whirlpool 統合
  - Manifest 市場作成とリミットオーダー
  - Meteora Dynamic AMM、DLMM プール、Alpha Vault
  - Openbook 市場作成
  - SNS の登録と解決
  - Jito バンドル
  - 資産価格取得のための Pyth 価格フィード
  - Alldomains の登録/解決
  - Adrena Protocol によるパーペチュアル取引
  - Drift Vaults、Perps、貸借
  - deBridge DLN によるクロスチェーンブリッジ
  - Wormhole によるクロスチェーンブリッジ

- **Solana Blinks**
   - Lulo による貸付（USDC の最高 APR）
   - Arcade ゲームの送信
   - JupSOL ステーキング
   - Solayer SOL（sSOL）ステーキング

- **非金融アクション**
  - バウンティ登録のための Gib Work

- **市場データ統合**
  - CoinGecko Pro API 統合
  - リアルタイムのトークン価格データ
  - トレンドのトークンとプール
  - 上位騰落の分析
  - トークン情報の検索
  - 最新プールの追跡

## 🤖 AI 統合機能

- **LangChain 統合**
  - ブロックチェーン操作のすぐ使える LangChain ツール
  - React フレームワークによる自律エージェント対応
  - 永続インタラクションのためのメモリ管理
  - リアルタイムフィードバックのためのストリーミング応答

- **Vercel AI SDK 統合**
  - AI エージェント統合のための Vercel AI SDK
  - フレームワーク非依存の対応
  - 迅速で容易なツールキットセットアップ

- **自律モード**
  - 誘導操作のためのインタラクティブチャットモード
  - 独立エージェント動作のための自律モード
  - 設定可能なアクション間隔
  - 内蔵のエラー処理と回復

- **AI ツール**
  - NFT アート生成のための DALL-E 統合
  - ブロックチェーンコマンドのための自然言語処理
  - 市場分析のための価格フィード統合
  - 自動意思決定機能

## 📃 ドキュメント
キットの完全なドキュメントは [docs.sendai.fun](https://docs.sendai.fun/v0/introduction) で見られる。

## 📦 インストール

```bash
npm install solana-agent-kit
```

## クイックスタート

```typescript
import { SolanaAgentKit, createSolanaTools } from "solana-agent-kit";

// Initialize with private key and optional RPC URL
const agent = new SolanaAgentKit(
  "your-wallet-private-key-as-base58",
  "https://api.mainnet-beta.solana.com",
  { OPENAI_API_KEY: "your-openai-api-key" } // optional config
);

// Create LangChain tools
const tools = createSolanaTools(agent);
```

## 使用例

### 新トークンのデプロイ

```typescript
const result = await agent.deployToken(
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

### 新 Token2022 のデプロイ

```typescript
const result = await agent.delpoyToken2022(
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

### Wormhole で対応チェーン全てを取得
```typescript
const chains = await agent.getWormholeSupportedChains();
console.log("Supported Chains:", chains);
```

### Wormhole でラップトークンを作成

```typescript

const result = await agent.createWrappedToken({
  destinationChain: "BaseSepolia", // Target chain
  tokenAddress: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", // Original token address
  network: "Testnet", // Network type (Testnet or Mainnet)
});
console.log("Wrapped Token Result:", result);
```

注：
 Wormhole でクロスチェーン操作を使うとき：
- 転送を試す前に必ず移行先チェーンが対応していることを確認する
- 環境に合わせて正しいネットワークパラメータ（"Testnet" または "Mainnet"）を使う
- 自動転送はまだ Solana でサポートされていないので、移行先アドレスのウォレット秘密鍵が .env に存在することを確認する

### Wormhole で CCTP 転送を実行
```typescript
const transfer = await agent.cctpTransfer({
  destinationChain: "Base Sepolia", // Target chain
  transferAmount: "1", // Amount to transfer
  network: "Testnet", // Network type (Testnet or Mainnet)
});
console.log("Transfer result:", transfer);
```

### Wormhole でトークン転送を実行
```typescript
const transfer = await agent.tokenTransfer({
  destinationChain: "Base Sepolia", // Target chain
  tokenAddress: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU", // Original token address or leave it empty to treansfer Native SOL
  network: "Testnet", // Network type (Testnet or Mainnet)
});
```

### 3Land で NFT コレクションを作成
```typescript
const isDevnet = false; // (Optional) if not present TX takes place in Mainnet
const priorityFeeParam = 1000000; // (Optional) if not present the default priority fee will be 50000

 const collectionOpts: CreateCollectionOptions = {
    collectionName: "",
    collectionSymbol: "",
    collectionDescription: "",
    mainImageUrl: ""
  };

const result = await agent.create3LandCollection(
      collectionOpts,
      isDevnet, // (Optional) if not present TX takes place in Mainnet
      priorityFeeParam, //(Optional)
    );
```

### 3Land で NFT を作成
3Land のツールで NFT を作ると、3.land ウェブサイトで自動的に販売される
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
const result = await agent.create3LandNft(
  collectionAccount,
  createItemOptions,
  isDevnet, // (Optional) if not present TX takes place in Mainnet
  withPool
  priorityFeeParam, //(Optional)
);

```

### NFT コレクションを作成

```typescript
const collection = await agent.deployCollection({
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

### トークンスワップ

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.trade(
  new PublicKey("target-token-mint"),
  100, // amount
  new PublicKey("source-token-mint"),
  300 // 3% slippage
);
```

### トークンを貸す

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.lendAssets(
  100 // amount of USDC to lend
);
```

### SOL をステーク

```typescript
const signature = await agent.stake(
  1 // amount in SOL to stake
);
```

### Solayer で SOL をステーク

```typescript
const signature = await agent.restake(
  1 // amount in SOL to stake
);

```

### ZK 圧縮経由で SPL トークンエアドロップを送る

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

  const signature = await agent.sendCompressedAirdrop(
    new PublicKey("JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN"), // mint
    42, // amount per recipient
    [
      new PublicKey("1nc1nerator11111111111111111111111111111111"),
      // ... add more recipients
    ],
    30_000 // priority fee in lamports
  );
})();
```

### Pyth から価格データを取得

```typescript

const priceFeedID = await agent.getPythPriceFeedID("SOL");

const price = await agent.getPythPrice(priceFeedID);

console.log("Price of SOL/USD:", price);
```

### PERP 取引を開く

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.openPerpTradeLong({
  price: 300, // $300 SOL Max price
  collateralAmount: 10, // 10 jitoSOL in
  collateralMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
  leverage: 50000, // x5
  tradeMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
  slippage: 0.3, // 0.3%
});
```

### PERP 取引を閉じる

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.closePerpTradeLong({
  price: 200, // $200 SOL price
  tradeMint: new PublicKey("J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn"), // jitoSOL
});
```

### 空のトークンアカウントを閉じる

``` typescript

const { signature } = await agent.closeEmptyTokenAccounts();
```

### Drift アカウントを作成

初期トークン預金で drift アカウントを作成する。
### Drift ボールトを作成

drift ボールトを作成する。

```typescript
const signature = await agent.createDriftVault({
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

### Drift ボールトに預金

トークンを drift ボールトに預ける。

```typescript
const signature = await agent.depositIntoDriftVault(100, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### 自分の Drift アカウントに預金

トークンを自分の drift アカウントに預ける。

```typescript
const {txSig} = await agent.depositToDriftUserAccount(100, "USDC")
```

### Drift ボールトアドレスを導出

drift ボールトアドレスを導出する。

```typescript
const vaultPublicKey = await agent.deriveDriftVaultAddress("my-drift-vault")
```

### Drift アカウントがあるか

エージェントが drift アカウントを持つか確認。

```typescript
const {hasAccount, account} = await agent.doesUserHaveDriftAccount()
```

### Drift アカウント情報を取得

drift アカウント情報を取得。

```typescript
const accountInfo = await agent.driftUserAccountInfo()
```

### Drift ボールトから引出を要求

drift ボールトからの引出を要求。

```typescript
const signature = await agent.requestWithdrawalFromDriftVault(100, "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### Drift ボールトでパーペチュアル取引

自分に委任された drift ボールトでパーペチュアル取引を開く。

```typescript
const signature = await agent.tradeUsingDelegatedDriftVault({
  vault: "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU",
  amount: 500,
  symbol: "SOL",
  action: "long",
  type: "limit",
  price: 180 // Please long limit order at $180/SOL
})
```

### 自分の Drift アカウントでパーペチュアル取引

自分の drift アカウントでパーペチュアル取引を開く。

```typescript
const signature = await agent.tradeUsingDriftPerpAccount({
  amount: 500,
  symbol: "SOL",
  action: "long",
  type: "limit",
  price: 180 // Please long limit order at $180/SOL
})
```

### Drift ボールトパラメータを更新

drift ボールトパラメータを更新。

```typescript
const signature = await agent.updateDriftVault({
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

### Drift アカウントから引出

自分の drift アカウントからトークンを引出。

```typescript
const {txSig} = await agent.withdrawFromDriftAccount(100, "USDC")
```

### Drift から借る

drift からトークンを借る。

```typescript
const {txSig} = await agent.withdrawFromDriftAccount(1, "SOL", true)
```

### Drift ローンを返済

drift からのローンを返済。

```typescript
const {txSig} = await agent.depositToDriftUserAccount(1, "SOL", true)
```

### Drift ボールトから引出

償還期間経過後に drift ボールトからトークンを引出。

```typescript
const signature = await agent.withdrawFromDriftVault( "41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### Drift ボールトが委任されるアドレスを更新

drift ボールトが委任されるアドレスを更新。

```typescript
const signature = await agent.updateDriftVaultDelegate("41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU", "new-address")
```

### Voltr ボールトのポジション値を取得

Voltr ボールト内の現在ポジション値と資産総額を取得。

```typescript
const values = await agent.voltrGetPositionValues("7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K")
```

### Voltr 戦略に預金

Voltr ボールト内の特定戦略に資産を預ける。

```typescript
const signature = await agent.voltrDepositStrategy(
  new BN("1000000000"), // amount in base units (e.g., 1 USDC = 1000000)
  "7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K", // vault
  "9ZQQYvr4x7AMqd6abVa1f5duGjti5wk1MHsX6hogPsLk"  // strategy
)
```

### Voltr 戦略から引出

Voltr ボールト内の特定戦略から資産を引出。

```typescript
const signature = await agent.voltrWithdrawStrategy(
  new BN("1000000000"), // amount in base units (e.g., 1 USDC = 1000000)
  "7opUkqYtxmQRriZvwZkPcg6LqmGjAh1RSEsVrdsGDx5K", // vault
  "9ZQQYvr4x7AMqd6abVa1f5duGjti5wk1MHsX6hogPsLk"  // strategy
)
```

### ID で Solana 資産を取得

```typescript
const asset = await agent.getAsset("41Y8C4oxk4zgJT1KXyQr35UhZcfsp5mP86Z2G7UUzojU")
```

### Allora から価格推論を取得

Allora の API から指定トークンと時間枠の価格を取得

```typescript
const sol5mPrice = await agent.getPriceInference("SOL", "5m");
console.log("5m price inference of SOL/USD:", sol5mPrice);
```

### Allora の全トピックを列挙

```typescript
const topics = await agent.getAllTopics();
console.log("Allora topics:", topics);
```

### Allora の特定トピックの推論を取得

```typescript
const inference = await agent.getInferenceByTopicId(42);
console.log("Allora inference for topic 42:", inference);
```

### Switchboard フィードをシミュレート

指定の Switchboard フィードをシミュレート。フィードは[ここ](https://ondemand.switchboard.xyz/solana/mainnet)で見つかるか作成。

```typescript
const value = await agent.simulateSwitchboardFeed(
      "9wcBMATS8bGLQ2UcRuYjsRAD7TPqB1CMhqfueBx78Uj2", // TRUMP/USD
      "http://crossbar.switchboard.xyz");;
console.log("Simulation resulted in the following value:", value);
```

### クロスチェーン・スワップ

```typescript
import { PublicKey } from "@solana/web3.js";

const signature = await agent.swap(
  amount: "10",
  fromChain: "bsc",
  fromToken: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
  toChain: "solana",
  toToken: "0x0000000000000000000000000000000000000000",
  dstAddr: "0xc2d3024d64f27d85e05c40056674Fd18772dd922",
);
```

### deBridge 経由のクロスチェーン・ブリッジ

Solana Agent Kit は deBridge の DLN プロトコルでクロスチェーン・トークン転送をサポート。使い方はこう：

1. 対応チェーンを確認：
```typescript
const chains = await agent.getDebridgeSupportedChains();
console.log("Available chains:", chains);
// Example output: { chains: [{ chainId: "1", chainName: "Ethereum" }, { chainId: "7565164", chainName: "Solana" }] }
```

2. 利用可能トークンを取得（任意）：
```typescript
const tokens = await agent.getDebridgeTokensInfo("1", "USDC"); // Search for USDC on Ethereum
console.log("Available tokens:", tokens);
// Shows tokens matching 'USDC' on the specified chain
```

3. ブリッジオーダー作成（SOL -> ETH）：
```typescript
const orderInput = {
  srcChainId: "7565164", // Solana
  srcChainTokenIn: "11111111111111111111111111111111", // Native SOL
  srcChainTokenInAmount: "1000000000", // 1 SOL (9 decimals)
  dstChainId: "1", // Ethereum
  dstChainTokenOut: "0x0000000000000000000000000000000000000000", // ETH
  dstChainTokenOutRecipient: "0x23C279e58ddF1018C3B9D0C224534fA2a83fb1d2" // ETH recipient
};

const order = await agent.createDebridgeOrder(orderInput);
console.log("Order created:", order);
// Contains transaction data and estimated amounts
```

4. ブリッジオーダーを実行：
```typescript
const signature = await agent.executeDebridgeOrder(order.tx.data);
console.log("Bridge transaction sent:", signature);
```

5. ブリッジ状態を確認：
```typescript
const status = await agent.checkDebridgeTransactionStatus(signature);
console.log("Bridge status:", status);
// Shows current status: Created, Fulfilled, etc.
```

注：チェーン間でブリッジするとき：
- Solana へ：受取人与えトークンミントに base58 アドレスを使う
- Solana から：受取人と ERC-20 形式トークンに EVM アドレスを使う
- ブリッジ取引の実行前に必ずアドレスと額を確認する

### CoinGecko からトークン価格データを取得


### トレンドのトークンを取得

```typescript
const trendingTokens = await agent.getTrendingTokens();
console.log("Trending tokens:", trendingTokens);
```

### 最新プールを取得

```typescript
const latestPools = await agent.getLatestPools();
console.log("Latest pools:", latestPools);
```

### トークン情報を取得

```typescript
const tokenInfo = await agent.getTokenInfo("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
console.log("Token info:", tokenInfo);
```

### 上位騰落を取得

```typescript
const topGainers = await agent.getTopGainers("24h", "all");
console.log("Top gainers:", topGainers);
```

### トレンドプールを取得

```typescript
const trendingPools = await agent.getTrendingPools("24h");
console.log("Trending pools:", trendingPools);
```

## DEX API ツール

### OKX DEX 統合

ツールキットは Solana 向け OKX DEX と包括的に統合する。DEX API ツールの使い方はこう：

### 対応トークンを取得

```typescript
const tokens = await agent.getTokens();
console.log("Supported tokens:", tokens);
// Returns list of tokens available on OKX DEX
```

### DEX クォートを取得

```typescript
const quote = await agent.getQuote(
  "So11111111111111111111111111111111111111112", // fromTokenAddress (SOL)
  "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // toTokenAddress (USDC)
  "1000000000", // amount in base units
  "0.5" // slippage (optional, default 0.5%)
);
console.log("Swap quote:", quote);
// Returns quote data with price, fees, and slippage, token symbol, decimals
```

### トークンスワップを実行

```typescript
const swapResult = await agent.executeSwap({
  fromTokenAddress: "So11111111111111111111111111111111111111112", // SOL
  toTokenAddress: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
  amount: "1000000000", // amount in base units
  autoSlippage: true, // optional, use auto slippage
  slippage: "0.1", // optional, custom slippage (0.1%)
  maxAutoSlippageBps: "100" // optional, max auto slippage in basis points
  userAddress: "signer-public-key" // optional, user wallet address
});
console.log("Swap executed:", swapResult);
```

### インストラクションデータをパース

```typescript
const parsedData = await agent.parseInstruction(
  "<programId>",
  "<instructionData>" // base64
)

console.log("parsed data:", parsedData)
```

### アカウントデータをパース

```typescript
const parsedData = await agent.parseAccount(
  "<programId>",
  "<accountData>" // base64
)

console.log("parsed data:", parsedData)
```

### Sanctum LST 価格を取得

```typescript
const prices = await agent.getSanctumLSTPrice([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1", 
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('prices', prices)
```

### Sanctum LST APY を取得

```typescript
const apys = await agent.getSanctumLSTAPY([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1", 
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('apys', apys)
```

### Sanctum LST TVL を取得

```typescript
const tvls = await agent.getSanctumLSTTVL([
  "bSo13r4TkiE4KumL71LsHTPpL2euBYLFx6h9HP3piy1", 
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
  ])

console.log('tvls', tvls)
```

### Sanctum 所有 LST を取得

```typescript
const lsts = await agent.getSanctumOwnedLST()

console.log('lsts', lsts)
```

### Sanctum Infinite プールに流動性を追加

```typescript
const txId = await agent.addSanctumLiquidity(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000
)

console.log('txId', txId)
```

### Sanctum Infinite プールから流動性を除去

```typescript
const txId = await agent.removeSanctumLiquidity(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000
)

console.log('txId', txId)
```

### Sanctum LST をスワップ

```typescript
const txId = await agent.swapSanctumLST(
  "So11111111111111111111111111111111111111112",
  "1000000000",
  "1100000000",
  5000,
  "7Q2afV64in6N6SeZsAAB81TJzwDoD6zpqmHkzi9Dcavn"
)

console.log('txId', txId)
```

### チェーンデータを取得

注：OKX DEX 統合を使うには次の環境変数を設定する必要がある：OKX API キーを [OKX Developer Portal](https://www.okx.com/web3/build/dev-portal) から取得
- `OKX_API_KEY`
- `OKX_SECRET_KEY`
- `OKX_API_PASSPHRASE`
- `OKX_PROJECT_ID`
- `RPC_URL`
- `SOLANA_PRIVATE_KEY`
- `SOLANA_WALLET_ADDRESS`
## 例

### LangGraph マルチエージェントシステム

リポジトリは LangGraph と Solana Agent Kit でマルチエージェントシステムを構築する高度な例を含む。`examples/agent-kit-langgraph` にあり、次を実証する：

- LangGraph の StateGraph を使うマルチエージェントアーキテクチャ
- 任務別の特化エージェント：
  - 基本クエリの汎用エージェント
  - 取引操作の転送/スワップエージェント
  - ブロックチェーンデータクエリのリードエージェント
  - ルーティングとオーケストレーションのマネージャエージェント
- 完全型付けの TypeScript 実装
- 環境ベースの設定

高度な Solana エージェントシステムの完全実装は [LangGraph の例](examples/agent-kit-langgraph) を見よ。

## 依存

ツールキットは重要な複数の Solana と Metaplex ライブラリに依存：

- @solana/web3.js
- @solana/spl-token
- @metaplex-foundation/digital-asset-standard-api
- @metaplex-foundation/mpl-token-metadata
- @metaplex-foundation/mpl-core
- @metaplex-foundation/umi
- @lightprotocol/compressed-token
- @lightprotocol/stateless.js
- @coingecko/sdk

## 貢献

貢献は歓迎！Pull Request を自由に提出されたい。
このプロジェクトへの貢献の詳細な指針は [CONTRIBUTING.md](CONTRIBUTING.md)。

## 貢献者

<a href="https://github.com/sendaifun/solana-agent-kit/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=sendaifun/solana-agent-kit" />
</a>

## スター歴史

[![Star History Chart](https://api.star-history.com/svg?repos=sendaifun/solana-agent-kit&type=Date)](https://star-history.com/#sendaifun/solana-agent-kit&Date)

## ライセンス

Apache-2 ライセンス

## ファンディング

OSS コミュニティにトークンや寄付を返したいなら — Public Solana Agent Kit トレジャリーアドレス：

Solana Network : EKHTbXpsm6YDgJzMkFxNU1LNXeWcUW7Ezf8mjUNQQ4Pa

## セキュリティ

このツールキットは秘密鍵と取引を扱う。常に安全な環境で使うことを確認し、秘密鍵を共有しないこと。
