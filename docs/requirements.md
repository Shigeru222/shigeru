# 要件定義書 — 国策銘柄分析アプリ「Shigeru」

**バージョン**: 1.0  
**作成日**: 2026-05-24  
**対象環境**: shigeru.vercel.app

---

## 1. プロジェクト概要

### 1.1 目的

日本の政府政策（骨太の方針）と株式市場を結びつけ、国策銘柄への投資判断を支援するWebアプリケーション。大型有名銘柄だけでなく、尖った事業を持つ中小型の「穴株」を発掘することも主要な目的とする。

### 1.2 ターゲットユーザー

日本の個人投資家で、以下の関心を持つ者：

- 政府の政策・予算動向から投資アイデアを得たい
- 数年後に成長が期待される中小型専門株を探したい
- AI・防衛・GXなど国策テーマの受益企業を体系的に調べたい

### 1.3 設計思想

- **政策ドリブン**: 24年分の骨太方針データを基盤に据え、政策の継続性・モメンタムで銘柄を評価する
- **穴株発掘**: 大型コングロマリットの「おまけ事業」ではなく、当該テーマを主軸とするコア企業を優先表示
- **データ＋AI**: Yahoo Finance でライブ財務データを取得し、Claude API で政策適合性・事業価値を分析

---

## 2. システム構成

### 2.1 技術スタック

| レイヤー | 技術 |
|---------|------|
| フロントエンド | React 18 / Next.js 16 App Router / TypeScript |
| スタイリング | Tailwind CSS / Lucide Icons |
| バックエンド | Next.js Route Handlers（サーバーレス） |
| AI分析 | Claude API（Anthropic SDK） |
| 株価データ | Yahoo Finance API（yahoo-finance2） |
| デプロイ | Vercel |

### 2.2 ディレクトリ構成

```
app/
├── stock/
│   ├── page.tsx                  # ダッシュボード
│   ├── [ticker]/page.tsx         # 銘柄詳細
│   ├── screener/page.tsx         # スクリーナー1（テーマ×財務）
│   ├── screener2/page.tsx        # スクリーナー2（事業キーワード）
│   └── history/page.tsx          # 骨太方針25年史
└── api/stock/
    ├── quote/route.ts
    ├── search/route.ts
    ├── history/route.ts
    ├── company-detail/route.ts
    ├── analyze/route.ts           # Claude API: 政策適合性分析
    ├── business-analysis/route.ts # Claude API: 事業価値分析
    ├── screener/route.ts
    ├── screener/search/route.ts
    ├── screener2/route.ts
    ├── policy-history/route.ts
    └── market-research/route.ts

lib/stock/
├── types.ts                      # コアインターフェース
├── policies.ts                   # 12政策テーママスタ
├── candidate-stocks.ts           # 候補銘柄リスト（約154社）
├── market-keywords.ts            # 事業キーワード（46件）
├── market-research.ts            # テーマ別市場調査データ
├── historical-policies.ts        # 骨太方針年次データ（2001〜2026）
├── scoring.ts                    # スクリーナー1スコアロジック
├── industry-theme-map.ts         # 業種→テーママッピング
└── yahoo-finance.ts              # Yahoo Finance ラッパー
```

---

## 3. 画面仕様

### 3.1 ダッシュボード（`/stock`）

#### 概要
アプリの起点となるメイン画面。12の政策テーマカードと銘柄検索フィールドを提供する。

#### 機能

| 機能 | 詳細 |
|------|------|
| テーマカード一覧 | 12テーマをカラーコード付きカードで一覧表示 |
| テーマ選択 | クリックで代表銘柄リストを展開 |
| 銘柄検索 | ティッカー・社名でリアルタイム検索、結果タップで詳細ページへ |
| スクリーナー1へのリンク | 「スコアで絞り込む」ボタン |
| スクリーナー2へのリンク | 「事業キーワード検索」エメラルドバナー |
| 骨太方針履歴へのリンク | 「骨太の方針25年史」ボタン |

#### 12政策テーマ

| ID | テーマ名 | カラー |
|----|---------|--------|
| ai-semiconductor | AI・半導体 | blue |
| gx | グリーン・トランスフォーメーション（GX） | green |
| defense | 防衛・安全保障 | red |
| digital-gov | デジタル・行政DX | purple |
| healthcare | 医療・介護・ヘルスケア | cyan |
| childcare | 少子化対策・子育て支援 | pink |
| tourism | 観光・インバウンド | orange |
| economic-security | 経済安全保障 | yellow |
| quantum-fusion | 量子・核融合 | indigo |
| aerospace | 航空・宇宙 | violet |
| content | コンテンツ・クリエイター産業 | sky |
| shipbuilding | 造船・海洋・強靱化 | teal |

---

### 3.2 銘柄詳細ページ（`/stock/[ticker]`）

#### 概要
個別銘柄の包括的分析を5セクションで提供する。

#### セクション構成

**① クォートパネル**
- リアルタイム株価・変化率（Yahoo Finance）
- 時価総額・PER・PBR・ROE・配当利回り

**② 政策適合性分析（AI生成）**
- Claude APIが以下を出力：
  - 関連政策テーマと適合スコア（0〜100）
  - 将来性スコア
  - 強み・リスク・総合サマリー
  - 投資推奨（strong_buy / buy / neutral / caution / avoid）

**③ 事業価値分析（AI生成）**
- Claude APIが以下を出力：
  - 解決する社会課題（課題名・深刻度・規模感）
  - 価値提案（対象顧客・ビジネスモデル・競合優位性）
  - 経済的堀（moat）・成長カタリスト・ESGハイライト
  - 事業の一言説明

**④ 企業詳細・財務**
- 5年間業績推移（売上・営業利益・純利益・EPS）
- 株主構成（内部者・機関投資家・浮動株比率）
- 主要機関株主リスト

**⑤ 株価チャート**
- 期間選択: 1ヶ月 / 3ヶ月 / 6ヶ月 / 1年 / 3年
- Yahoo Finance 時系列データを使用

---

### 3.3 スクリーナー1（`/stock/screener`）

#### 概要
政策テーマ・時価総額・受益タイプの3軸でスコアリングし、100点満点で銘柄を順位付けするツール。

#### フィルター

| フィルター | 選択肢 |
|-----------|--------|
| 政策テーマ | 12テーマから複数選択可 |
| 時価総額 | 大型（1兆円以上）/ 中型（1000億〜1兆）/ 小型（1000億未満） |
| 受益タイプ | 直接受益 / 間接受益 / インフラ提供（複数選択可） |

#### スコアリング（100点満点）

| 項目 | 配点 | 評価基準 |
|------|------|----------|
| 政策直接性 | 0〜35点 | 当該テーマのコア企業か周辺企業か |
| 政策継続性 | 0〜25点 | テーマの継続年数・モメンタム |
| 財務健全性 | 0〜25点 | PER・PBR・ROE・成長率 |
| 市場成長性 | 0〜15点 | テーマ市場のCAGR予測 |

#### 表示情報

- ティッカー・社名・関連テーマ
- スコアバー（80点以上: 緑、65〜79: 青、50〜64: 黄、50未満: グレー）
- 推奨バッジ（強い買い / 買い / 中立 / 注意 / 見送り）
- 財務指標（株価・PER・PBR・ROE・配当利回り）

---

### 3.4 スクリーナー2（`/stock/screener2`）

#### 概要
「事業キーワード」をチップで選択し、それに紐づく企業をライブ財務データ付きで表示するツール。**穴株（コア＆中小型）の発掘に特化**した設計。

#### キーワード体系

9カテゴリ・46キーワードを収録：

| カテゴリ | 色 | キーワード例 |
|---------|-----|------------|
| AI・デジタル | blue | 生成AI、医療AI、行政DX、サイバーセキュリティ、量子コンピュータ |
| エネルギー・GX | green | 洋上風力、水素、次世代蓄電池、核融合、EV・CASE |
| 産業・製造・防衛 | orange | 半導体国産化、防衛装備、造船・LNG、自動運転、ドローン |
| 医療・バイオ | cyan | 創薬・バイオ医薬、医療機器・手術支援ロボット、介護DX |
| 社会・生活 | purple | インバウンド・観光DX、防災・国土強靱化、子育て支援・EdTech |
| 農業・食・海洋 | lime | スマート農業、海洋養殖、農産物輸出、林業DX |
| インフラ・建設・物流 | amber | 建設DX・BIM/CIM、物流DX、水インフラ、空き家対策 |
| 金融・経済安全保障 | yellow | GX金融、デジタル円・FinTech、サプライチェーン強靱化、海底ケーブル |
| 環境・循環・素材 | teal | CCUS・カーボンリサイクル、サーキュラーエコノミー、先端素材、アンモニア |

#### フィルター機能

| フィルター | 説明 |
|-----------|------|
| カテゴリタブ | 9カテゴリで絞り込み、キーワードをチップで選択 |
| コアのみ表示 | relevance='core'の企業のみ表示（当該テーマが主軸の企業） |
| 時価総額上限 | 制限なし / 〜1兆円 / 〜3000億 / 〜1000億 |
| **穴株モード** | コアのみ＋時価総額〜3000億をワンタップで適用 |

#### 表示情報

- ティッカー（モノスペース）・社名
- コア/関連バッジ
- 紐づくキーワードタグ
- 選定理由テキスト
- 株価・変化率・PER・PBR・ROE・時価総額・配当利回り

---

### 3.5 骨太方針25年史（`/stock/history`）

#### 概要
2001〜2026年の骨太の方針における政策テーマの優先度変遷を可視化。投資判断の歴史的コンテキストを提供する。

#### 構成セクション

**① ヘッダー**
- 対象期間: 2001〜2026年（26年分）
- 内閣: 小泉〜高市（高市内閣の「日本成長戦略」を含む）

**② 政策継続性ランキング**
- 12テーマを累積優先度スコアで順位付け
- 各テーマ: 継続年数・最高優先度・モメンタムバッジ（加速中/安定/減速）
- クリックでテーマ詳細を展開

**③ 政策優先度ヒートマップ**
- 年（列）× テーマ（行）のマトリックス
- セルカラー: 最重要（赤）/ 重要（黄）/ 中程度（青）/ 対象外（グレー）
- セルホバーで詳細テキスト表示

**④ テーマ別市場調査データ**
- 国内市場規模・成長率予測（CAGR）・政府支援規模
- 戦略的意義・投資ポイント
- 主要政府支援プログラムと予算額

**⑤ 年別政策詳細タイムライン**
- 年ごとに折りたたみ展開
- 展開時: 経済コンテキスト + テーマ別優先度カード（優先度順）
- **2026年のみ**: 各テーマカードをタップすると「主要プレーヤー・関連ベンチャー」が展開表示

**⑥ 投資への示唆**
- 継続政策（低リスク）・加速政策（高リターン期待）
- モメンタム銘柄の見極め方・政権交代リスク

#### 2026年テーマカード プレーヤー展開機能

| 表示項目 | 詳細 |
|---------|------|
| ティッカー | 青モノスペース（例: `6526.T`） |
| 会社名 | ホバーで水色に変化 |
| コア/関連バッジ | コア=エメラルド、関連=グレー |
| 事業理由 | 当該テーマとの関連説明（40字以内） |
| キーワードタグ | 紐づく事業キーワード名 |
| タップ動作 | `/stock?q=TICKER` に遷移 |

データソース: `MARKET_KEYWORDS` から `themeId` でフィルタリング、ティッカー重複除去、コア優先ソート。

---

## 4. データモデル

### 4.1 政策テーマ（`PolicyTheme`）

```typescript
interface PolicyTheme {
  id: string
  title: string
  subtitle: string
  description: string
  keywords: string[]
  color: string         // Tailwindカラー名
  icon: string          // 絵文字
  representativeStocks: { ticker: string; name: string; reason: string }[]
}
```

### 4.2 事業キーワード（`MarketKeyword`）

```typescript
interface MarketKeyword {
  id: string
  keyword: string
  category: KeywordCategory      // 9カテゴリのunion type
  themeId: string                // 政策テーマIDへの参照
  description: string            // 60字以内
  policyBasis: string
  companies: KeywordCompany[]
}

interface KeywordCompany {
  ticker: string
  name: string
  reason: string                 // 40字以内
  relevance: 'core' | 'supporting'
}
```

### 4.3 スクリーナー2結果（`Screener2Result`）

```typescript
interface Screener2Result {
  ticker: string
  name: string
  keywords: { id: string; keyword: string; category: string; relevance: 'core' | 'supporting' }[]
  reason: string
  relevance: 'core' | 'supporting'
  price: number | null
  changePercent: number | null
  per: number | null
  pbr: number | null
  roe: number | null
  marketCap: number | null
  dividendYield: number | null
}
```

### 4.4 年次政策エントリ（`AnnualPolicyEntry`）

```typescript
interface AnnualPolicyEntry {
  year: number
  cabinet: string
  overallTheme: string
  economicContext: string
  themePresence: Record<string, {
    priority: 'top' | 'high' | 'medium' | 'none'
    description: string
    budgetTrend: 'surge' | 'increase' | 'stable' | 'decrease' | 'na'
  }>
}
```

### 4.5 政策継続性（`PolicyContinuity`）

```typescript
interface PolicyContinuity {
  themeId: string
  continuousYears: number
  totalScore: number
  maxPriority: 'top' | 'high' | 'medium' | 'none'
  recentMomentum: 'accelerating' | 'stable' | 'declining'
  avgScore: number
}
```

### 4.6 スクリーナー1スコア（`StockScore`）

```typescript
interface StockScore {
  ticker: string
  name: string
  themes: string[]
  scores: {
    policyDirectness: number   // 0〜35
    policyContinuity: number   // 0〜25
    financialHealth: number    // 0〜25
    marketGrowth: number       // 0〜15
    total: number              // 0〜100
  }
  primaryThemeId: string
  primaryThemeTitle: string
  recommendation: 'strong_buy' | 'buy' | 'neutral' | 'caution' | 'avoid'
}
```

---

## 5. API仕様

### 5.1 エンドポイント一覧

| エンドポイント | メソッド | 用途 | 主な入力 | 主な出力 |
|--------------|---------|------|---------|---------|
| `/api/stock/quote` | GET | リアルタイム株価取得 | `?ticker=` | StockQuote |
| `/api/stock/search` | GET | 銘柄検索 | `?q=` | 候補銘柄リスト |
| `/api/stock/history` | GET | 株価チャートデータ | `?ticker=&period=` | 時系列データ |
| `/api/stock/company-detail` | GET | 企業詳細・財務 | `?ticker=` | CompanyDetail |
| `/api/stock/analyze` | POST | AI政策適合性分析 | 銘柄情報JSON | PolicyAnalysis |
| `/api/stock/business-analysis` | POST | AI事業価値分析 | 銘柄情報JSON | BusinessAnalysis |
| `/api/stock/screener` | POST | スクリーナー1実行 | テーマ・条件JSON | StockScore[] |
| `/api/stock/screener/search` | GET | スクリーナー1内検索 | `?q=` | フィルタ結果 |
| `/api/stock/screener2` | POST | スクリーナー2実行 | `{ keywordIds: string[] }` | Screener2Result[] |
| `/api/stock/policy-history` | GET | 骨太方針履歴取得 | なし | 年次データ＋継続性 |
| `/api/stock/market-research` | POST | テーマ別市場調査 | `{ themeIds: string[] }` | MarketResearch[] |

### 5.2 スクリーナー2 リクエスト/レスポンス詳細

**リクエスト（POST `/api/stock/screener2`）**

```json
{
  "keywordIds": ["generative-ai", "cyber-security", "drone"]
}
```

**処理フロー**

1. `keywordIds` に合致する `MARKET_KEYWORDS` エントリを取得
2. 各キーワードの `companies` を統合、ティッカーで重複除去
3. 重複企業は `relevance='core'` を優先して引き継ぎ
4. Yahoo Finance から各銘柄の財務データを取得（300ms間隔バッチ）
5. コア企業優先→複数キーワード該当企業優先→時価総額降順でソート
6. レスポンス返却

---

## 6. マスターデータ仕様

### 6.1 候補銘柄リスト（`candidate-stocks.ts`）

- 収録社数: 約154社
- 各エントリ: ティッカー・社名・時価総額区分（large/mid/small）・関連テーマ（benefitType付き）
- benefitType: `primary`（直接受益）/ `secondary`（間接受益）/ `enabler`（インフラ提供）

### 6.2 事業キーワードデータ（`market-keywords.ts`）

- キーワード総数: 46件（9カテゴリ）
- 各キーワードに5〜15社程度の企業を収録
- 各企業に `relevance: 'core' | 'supporting'` を付与
  - `core`: 当該ビジネスが主軸の企業（純粋プレー）
  - `supporting`: 大企業の一事業として関連する企業

### 6.3 骨太方針データ（`historical-policies.ts`）

- 対象年: 2001〜2026年（26年分）
- 各年: 内閣名・年次テーマ・経済コンテキスト
- 各テーマの優先度: top / high / medium / none
- 予算トレンド: surge / increase / stable / decrease / na
- 継続性計算ロジック内蔵（`computePolicyContinuity(themeId)`）

### 6.4 市場調査データ（`market-research.ts`）

- 全12テーマを収録
- 各テーマ: 国内・グローバル市場規模、CAGR、政府支援総額・主要プログラム、サプライチェーン構造（上流/中流/下流）、戦略的意義

---

## 7. 非機能要件

### 7.1 パフォーマンス

| 項目 | 要件 |
|------|------|
| Yahoo Finance バッチ取得 | 300ms間隔でリクエスト（レート制限対応） |
| スクリーナー2 結果件数上限 | 最大50件 |
| クライアントサイドフィルタ | コアのみ/時価総額フィルタはre-fetch不要、派生stateで即時反映 |

### 7.2 UI/UX

| 項目 | 要件 |
|------|------|
| デザインテーマ | ダークモード固定（`glass`モーフィズム） |
| 言語 | 日本語（UI全体・AI出力） |
| レスポンシブ | モバイル・タブレット・デスクトップ対応 |
| ローディング状態 | スピナーアニメーション表示 |
| エラー状態 | ユーザーフレンドリーなエラーメッセージ表示 |

### 7.3 データ整合性

| 項目 | 要件 |
|------|------|
| themeId整合 | `market-keywords.ts` の `defense-security` と `policies.ts` の `defense` はページ側でマッピング変換 |
| 重複企業処理 | 同一ティッカーが複数キーワードに登場する場合、`core` を優先 |
| AI分析コンテキスト | 骨太方針データ（2001〜2026）をシステムプロンプトに含め、一貫した分析を提供 |

---

## 8. 将来拡張（未実装・検討事項）

| 機能 | 概要 |
|------|------|
| 事業キーワード追加 | 現在46件→100件以上への拡充（国策関連の更なる細分化） |
| 2026年以前のプレーヤー表示 | 現在は2026年のみ。他年度への展開 |
| ウォッチリスト | お気に入り銘柄の保存・通知機能 |
| 決算連動アラート | 決算発表・業績修正時の政策関連性再評価 |
| TSE全銘柄カバレッジ | 現在は事前定義リスト内のみ。動的検索との組み合わせ |
| 英語対応 | 海外投資家向けUI多言語化 |

---

*本書はアプリの現行実装（2026-05-24時点）を反映したものです。*
