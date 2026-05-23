export type KeywordCategory =
  | 'AI・デジタル'
  | 'エネルギー・GX'
  | '産業・製造・防衛'
  | '医療・バイオ'
  | '社会・生活'
  | '農業・食・海洋'
  | 'インフラ・建設・物流'
  | '金融・経済安全保障'
  | '環境・循環・素材'

export interface KeywordCompany {
  ticker: string
  name: string
  reason: string        // max 40 chars
  relevance: 'core' | 'supporting'
}

export interface MarketKeyword {
  id: string
  keyword: string
  category: KeywordCategory
  themeId: string
  description: string   // max 60 chars
  policyBasis: string
  companies: KeywordCompany[]
}

export const MARKET_KEYWORDS: MarketKeyword[] = [
  // ── AI・デジタル ──────────────────────────────────────────────────────────
  {
    id: 'generative-ai',
    keyword: '生成AI・AIソリューション',
    category: 'AI・デジタル',
    themeId: 'ai-semiconductor',
    description: 'ChatGPT等の生成AIや産業向けAIソリューションの開発・導入',
    policyBasis: '高市政権「AI・半導体戦略」官民投資2030年135兆円目標',
    companies: [
      { ticker: '4259.T', name: 'エクサウィザーズ',   reason: '介護・創薬・行政AI。社会課題解決型AIで政策の主要対象',  relevance: 'core' },
      { ticker: '3993.T', name: 'PKSHAテクノロジー',  reason: 'AIアルゴリズム開発・金融製造向けAI実装',               relevance: 'core' },
      { ticker: '4488.T', name: 'AI inside',          reason: 'AI-OCRで行政・金融のデジタル化を推進',                  relevance: 'core' },
      { ticker: '4180.T', name: 'Appier Group',       reason: '日本発グローバルAI企業。マーケティングAI',              relevance: 'core' },
      { ticker: '4382.T', name: 'HEROZ',              reason: '将棋AIを産業応用。建設・金融AIソリューション',           relevance: 'core' },
      { ticker: '4052.T', name: 'フォーサイト',        reason: 'エッジAI・画像解析AI。製造/インフラ向け',              relevance: 'core' },
      { ticker: '2158.T', name: 'FRONTEO',            reason: 'AI法律・コンプライアンス解析エンジン',                  relevance: 'core' },
      { ticker: '3655.T', name: 'ブレインパッド',      reason: 'データ分析・AI活用で官公庁DXを直接支援',               relevance: 'core' },
      { ticker: '4425.T', name: 'Kudan',              reason: '自律移動AIの基幹技術（SLAM）',                         relevance: 'core' },
      { ticker: '6702.T', name: '富士通',              reason: '国産LLM開発・AI基盤を政府向けに提供',                  relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: 'AI・生体認証で官公庁DX支援',                          relevance: 'supporting' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: 'AI導入SI・生成AIコンサル',                            relevance: 'supporting' },
      { ticker: '9984.T', name: 'ソフトバンクG',       reason: 'AI・半導体スタートアップへの大規模投資',               relevance: 'supporting' },
      { ticker: '4307.T', name: '野村総合研究所',      reason: 'AI活用コンサル・金融DX',                              relevance: 'supporting' },
    ],
  },
  {
    id: 'medical-ai',
    keyword: '医療AI・ヘルスケアDX',
    category: 'AI・デジタル',
    themeId: 'healthcare',
    description: 'AI診断・電子カルテ・オンライン診療等の医療デジタル化',
    policyBasis: '医療DX推進本部「全国医療情報プラットフォーム」整備2030年まで',
    companies: [
      { ticker: '4259.T', name: 'エクサウィザーズ',   reason: '介護・創薬AIで医療DXを直接推進',                      relevance: 'core' },
      { ticker: '4480.T', name: 'メドレー',           reason: 'オンライン診療・医師向けクラウドDX',                  relevance: 'core' },
      { ticker: '4483.T', name: 'JMDC',               reason: 'レセプト・健診データで医療ビッグデータ分析',           relevance: 'core' },
      { ticker: '2413.T', name: 'M3',                 reason: '医師会員300万人超の医療情報プラットフォーム',          relevance: 'core' },
      { ticker: '2158.T', name: 'FRONTEO',            reason: 'AI創薬・医療文書解析エンジン',                        relevance: 'core' },
      { ticker: '4488.T', name: 'AI inside',          reason: '病院受付・医療書類のAI-OCR化',                        relevance: 'core' },
      { ticker: '4901.T', name: '富士フイルムHD',      reason: 'AI医療画像診断・CDMO事業',                           relevance: 'supporting' },
      { ticker: '3993.T', name: 'PKSHAテクノロジー',  reason: '医療機関向けAIアルゴリズム実装',                      relevance: 'supporting' },
    ],
  },
  {
    id: 'digital-government',
    keyword: '行政DX・電子政府',
    category: 'AI・デジタル',
    themeId: 'digital-gov',
    description: 'マイナンバー活用・ガバメントクラウド・行政手続きオンライン化',
    policyBasis: 'デジタル庁「ガバメントクラウド」全省庁移行2025年度目標',
    companies: [
      { ticker: '4307.T', name: '野村総合研究所',      reason: '官公庁向けシステム開発・DXコンサル',                  relevance: 'core' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: '政府基幹SI・マイナンバー関連システム',                relevance: 'core' },
      { ticker: '4684.T', name: 'オービック',          reason: '統合業務パッケージで行政・中堅企業DX',                relevance: 'core' },
      { ticker: '4488.T', name: 'AI inside',          reason: '行政書類AI-OCR化の直接受益企業',                      relevance: 'core' },
      { ticker: '4443.T', name: 'Sansan',             reason: 'BtoBデジタル化・電子契約推進',                        relevance: 'core' },
      { ticker: '3994.T', name: 'マネーフォワード',    reason: 'インボイス・電子帳簿保存法対応クラウド',              relevance: 'core' },
      { ticker: '4478.T', name: 'freee',              reason: '電子帳簿保存・クラウド会計で行政DX対応',              relevance: 'core' },
      { ticker: '6702.T', name: '富士通',              reason: '政府DXシステム・ガバメントクラウド対応',              relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: '社会インフラ・自治体DXシステム',                      relevance: 'supporting' },
    ],
  },
  {
    id: 'cybersecurity',
    keyword: 'サイバーセキュリティ',
    category: 'AI・デジタル',
    themeId: 'economic-security',
    description: '重要インフラ保護・ゼロトラスト・国産セキュリティ製品',
    policyBasis: '経済安全保障推進法「重要インフラ保護」2024年完全施行',
    companies: [
      { ticker: '3692.T', name: 'FFRIセキュリティ',   reason: '国産サイバーセキュリティ技術・政府案件多数',           relevance: 'core' },
      { ticker: '4307.T', name: '野村総合研究所',      reason: 'セキュリティコンサルと金融インフラ保護',              relevance: 'core' },
      { ticker: '6702.T', name: '富士通',              reason: '政府・重要インフラ向けセキュリティ提供',              relevance: 'supporting' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: 'サイバー攻撃対策・SIEM運用サービス',                  relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: '生体認証・セキュリティソリューション',                relevance: 'supporting' },
      { ticker: '9984.T', name: 'ソフトバンクG',       reason: 'セキュリティサービス・クラウドセキュリティ',          relevance: 'supporting' },
    ],
  },
  {
    id: 'quantum-computer',
    keyword: '量子コンピュータ',
    category: 'AI・デジタル',
    themeId: 'quantum-fusion',
    description: '量子コンピュータ・量子暗号・量子センサーの研究開発・実用化',
    policyBasis: '量子技術イノベーション戦略2.0 官民投資1,000億円超（2030年）',
    companies: [
      { ticker: '6702.T', name: '富士通',              reason: '国産量子コンピュータ「フジツウ量子シミュレータ」開発',  relevance: 'core' },
      { ticker: '6701.T', name: 'NEC',                reason: '超伝導量子アニーリング・量子暗号通信',                relevance: 'core' },
      { ticker: '6502.T', name: '東芝',               reason: '量子暗号通信システム・量子鍵配送',                    relevance: 'core' },
      { ticker: '5803.T', name: '住友電工',            reason: '超伝導線材（量子コンピュータの基幹素材）',            relevance: 'core' },
      { ticker: '2345.T', name: 'クォンタムソリューションズ', reason: '量子関連小型株・量子SI',                      relevance: 'supporting' },
      { ticker: '6857.T', name: 'アドバンテスト',      reason: '量子デバイス測定・テスト装置',                      relevance: 'supporting' },
    ],
  },
  {
    id: 'space-industry',
    keyword: '宇宙産業・宇宙ビジネス',
    category: 'AI・デジタル',
    themeId: 'aerospace',
    description: 'ロケット・人工衛星・月面探査・宇宙利用ビジネス',
    policyBasis: '宇宙戦略基金1兆円 2024年創設・H3ロケット商用化推進',
    companies: [
      { ticker: '7011.T', name: '三菱重工業',          reason: 'H-IIAロケット製造・宇宙インフラ基幹企業',            relevance: 'core' },
      { ticker: '7013.T', name: 'IHI',                reason: 'ロケットエンジン・宇宙推進システム',                  relevance: 'core' },
      { ticker: '6701.T', name: 'NEC',                reason: '人工衛星・宇宙システム開発',                         relevance: 'core' },
      { ticker: '9348.T', name: 'ispace',             reason: '民間月面探査・月資源ビジネスのパイオニア',            relevance: 'core' },
      { ticker: '7012.T', name: '川崎重工業',          reason: '宇宙構造物・衛星バス製造',                          relevance: 'supporting' },
      { ticker: '6702.T', name: '富士通',              reason: '宇宙システム・地上管制ソフトウェア',                  relevance: 'supporting' },
    ],
  },

  // ── エネルギー・GX ────────────────────────────────────────────────────────
  {
    id: 'offshore-wind',
    keyword: '洋上風力発電',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: '浮体式・着床式洋上風力タービン・設置・運用',
    policyBasis: '洋上風力産業ビジョン 2040年までに30〜45GW 建設コスト半減目標',
    companies: [
      { ticker: '7011.T', name: '三菱重工業',          reason: '洋上風力タービン・設置・保守の主力企業',              relevance: 'core' },
      { ticker: '7012.T', name: '川崎重工業',          reason: '洋上風力設備・浮体構造物製造',                      relevance: 'core' },
      { ticker: '6501.T', name: '日立製作所',          reason: '洋上変電所・制御システム・送電インフラ',              relevance: 'core' },
      { ticker: '5401.T', name: '日本製鉄',            reason: '洋上風力用大型鋼材・モノパイル供給',                 relevance: 'core' },
      { ticker: '9101.T', name: '日本郵船',            reason: '洋上風力設置船・海上物流サービス',                   relevance: 'supporting' },
      { ticker: '1801.T', name: '大成建設',            reason: '洋上風力基礎・海底ケーブル敷設工事',                 relevance: 'supporting' },
      { ticker: '1802.T', name: '大林組',              reason: '洋上風力施工・港湾整備',                            relevance: 'supporting' },
    ],
  },
  {
    id: 'perovskite-solar',
    keyword: 'ペロブスカイト太陽電池',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: '次世代薄膜型太陽電池。建物外壁・曲面設置が可能な日本発技術',
    policyBasis: 'GI基金ペロブスカイト型太陽電池 2,000億円超支援・2030年実用化',
    companies: [
      { ticker: '4901.T', name: '富士フイルムHD',      reason: 'ペロブスカイト太陽電池フィルム型を研究・開発',        relevance: 'core' },
      { ticker: '4005.T', name: '住友化学',            reason: '有機EL・太陽電池向け機能材料',                      relevance: 'core' },
      { ticker: '6502.T', name: '東芝',               reason: '薄膜太陽電池・固体電解質の技術開発',                 relevance: 'core' },
      { ticker: '4208.T', name: '宇部興産',            reason: '電池材料・機能性化学品',                            relevance: 'supporting' },
      { ticker: '4043.T', name: '東ソー',              reason: '化学素材・機能性材料',                              relevance: 'supporting' },
    ],
  },
  {
    id: 'methanation',
    keyword: 'メタネーション・e-fuel',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: 'CO₂と水素を合成したメタン・合成燃料。既存ガスインフラ活用',
    policyBasis: 'GI基金メタネーション 3,000億円 2030年都市ガス1%混入商用化',
    companies: [
      { ticker: '9531.T', name: '東京ガス',            reason: 'メタネーション実証・都市ガス網で大規模展開',          relevance: 'core' },
      { ticker: '9532.T', name: '大阪ガス',            reason: 'メタネーション技術開発・実証プラント運営',            relevance: 'core' },
      { ticker: '7011.T', name: '三菱重工業',          reason: 'メタネーション・CCUS大型プラント建設',               relevance: 'core' },
      { ticker: '7013.T', name: 'IHI',                reason: 'メタネーション装置製造・アンモニア燃料',              relevance: 'core' },
      { ticker: '6501.T', name: '日立製作所',          reason: 'エネルギー管理・変換システム',                      relevance: 'supporting' },
      { ticker: '1605.T', name: 'INPEX',              reason: 'カーボンニュートラルLNG・CCS事業',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'hydrogen-energy',
    keyword: '水素エネルギー・燃料電池',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: 'グリーン水素製造・輸送・燃料電池発電・FCV普及',
    policyBasis: '水素基本戦略改訂 官民投資15兆円 2030年年間300万トン供給目標',
    companies: [
      { ticker: '7012.T', name: '川崎重工業',          reason: '液化水素運搬船・大型水素サプライチェーン構築',        relevance: 'core' },
      { ticker: '7203.T', name: 'トヨタ自動車',        reason: 'FCV（ミライ）・水素エンジン開発の世界リーダー',       relevance: 'core' },
      { ticker: '6902.T', name: 'デンソー',            reason: '燃料電池スタック・車載水素システム',                 relevance: 'core' },
      { ticker: '7013.T', name: 'IHI',                reason: '水素ガスタービン・水素混焼発電',                     relevance: 'core' },
      { ticker: '9101.T', name: '日本郵船',            reason: '液化水素タンカー・アンモニア船運航',                 relevance: 'supporting' },
      { ticker: '5401.T', name: '日本製鉄',            reason: 'グリーン水素製鉄・水素還元製鉄技術',                 relevance: 'supporting' },
    ],
  },
  {
    id: 'next-gen-battery',
    keyword: '次世代蓄電池・全固体電池',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: '全固体電池・リチウム硫黄電池等。EV革命と再エネ蓄電の鍵',
    policyBasis: 'GI基金蓄電池 3,000億円 国内製造能力2030年100GWh目標',
    companies: [
      { ticker: '6752.T', name: 'パナソニックHD',      reason: '全固体電池・円筒形EV電池でテスラ等に供給',           relevance: 'core' },
      { ticker: '6674.T', name: 'GSユアサ',            reason: 'EV車載電池・産業用蓄電池国内大手',                  relevance: 'core' },
      { ticker: '5401.T', name: '日本製鉄',            reason: 'EV向け電磁鋼板・電池外装材',                        relevance: 'core' },
      { ticker: '4208.T', name: '宇部興産',            reason: '電池電解液・セパレータ等の電池材料',                 relevance: 'core' },
      { ticker: '7203.T', name: 'トヨタ自動車',        reason: '全固体電池2027年搭載目標・世界最多特許',             relevance: 'supporting' },
      { ticker: '6902.T', name: 'デンソー',            reason: '電池制御システム・BMS',                             relevance: 'supporting' },
    ],
  },
  {
    id: 'nuclear-fusion',
    keyword: '核融合エネルギー',
    category: 'エネルギー・GX',
    themeId: 'quantum-fusion',
    description: '重水素を燃料とする究極のクリーンエネルギー。2040年代商用化目標',
    policyBasis: '核融合戦略（2023年） 民間核融合企業支援・ITER分担継続',
    companies: [
      { ticker: '7011.T', name: '三菱重工業',          reason: 'ITER国際核融合炉の主要機器製造・供給',               relevance: 'core' },
      { ticker: '7013.T', name: 'IHI',                reason: '核融合炉ブランケット・プラズマ対向機器',              relevance: 'core' },
      { ticker: '5803.T', name: '住友電工',            reason: '超伝導線材（核融合磁場コイルの素材）',               relevance: 'core' },
      { ticker: '6702.T', name: '富士通',              reason: '核融合プラズマシミュレーション・計算科学',            relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: 'プラズマ制御システム・センシング技術',                relevance: 'supporting' },
    ],
  },
  {
    id: 'ev-electrification',
    keyword: 'EV・電動化・CASE',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: 'EV・PHV・FCV普及。コネクテッド・自動化・シェア・電動化',
    policyBasis: '2035年乗用車新車販売100%電動化目標・充電インフラ整備',
    companies: [
      { ticker: '7203.T', name: 'トヨタ自動車',        reason: 'EV・FCV・PHEV全方位戦略の世界最大手',               relevance: 'core' },
      { ticker: '7267.T', name: 'ホンダ',              reason: '2040年EV・FCV100%化宣言',                           relevance: 'core' },
      { ticker: '7201.T', name: '日産自動車',          reason: 'リーフ・アリアでEV先行・e-Power展開',               relevance: 'core' },
      { ticker: '6902.T', name: 'デンソー',            reason: '車載電動部品・インバーターのトップサプライヤー',       relevance: 'core' },
      { ticker: '6752.T', name: 'パナソニックHD',      reason: 'テスラ向けEV電池・車載インフォ',                    relevance: 'core' },
      { ticker: '6674.T', name: 'GSユアサ',            reason: 'EV車載電池・HV電池国内最大手',                      relevance: 'supporting' },
    ],
  },

  // ── 産業・製造・防衛 ──────────────────────────────────────────────────────
  {
    id: 'domestic-semiconductor',
    keyword: '半導体国産化・先端半導体',
    category: '産業・製造・防衛',
    themeId: 'ai-semiconductor',
    description: 'TSMC誘致・ラピダス・国内半導体製造能力の戦略的強化',
    policyBasis: '半導体・デジタル産業戦略 官民投資10兆円超・経済安保推進法',
    companies: [
      { ticker: '8035.T', name: '東京エレクトロン',    reason: '半導体製造装置の国内最大手・TSMC向け',               relevance: 'core' },
      { ticker: '6857.T', name: 'アドバンテスト',      reason: 'AIチップ向けテスト装置で世界首位',                   relevance: 'core' },
      { ticker: '6920.T', name: 'レーザーテック',      reason: 'EUV検査装置で世界シェア独占',                       relevance: 'core' },
      { ticker: '4063.T', name: '信越化学工業',        reason: 'シリコンウェーハで世界首位',                        relevance: 'core' },
      { ticker: '4185.T', name: 'JSR',                reason: '半導体フォトレジスト材料で世界大手',                 relevance: 'core' },
      { ticker: '4369.T', name: 'トリケミカル研究所',  reason: '先端半導体向け特殊ガス材料',                        relevance: 'core' },
      { ticker: '6723.T', name: 'ルネサスエレクトロニクス', reason: '車載・産業用マイコンの国内大手',               relevance: 'core' },
      { ticker: '6146.T', name: 'ディスコ',           reason: 'ウェーハ切断・研削装置で世界高シェア',               relevance: 'supporting' },
      { ticker: '4004.T', name: '昭和電工マテリアルズ', reason: '半導体研磨材・CMP材料',                           relevance: 'supporting' },
    ],
  },
  {
    id: 'defense-equipment',
    keyword: '防衛装備・防衛産業',
    category: '産業・製造・防衛',
    themeId: 'defense-security',
    description: '戦闘機・艦艇・ミサイル・防衛電子機器の国内製造',
    policyBasis: '防衛費GDP比2%目標 5年間43兆円・防衛装備移転三原則改定',
    companies: [
      { ticker: '7011.T', name: '三菱重工業',          reason: '戦闘機・護衛艦・ミサイル製造の中核',                 relevance: 'core' },
      { ticker: '7012.T', name: '川崎重工業',          reason: '潜水艦・哨戒機・軍用ヘリコプター',                   relevance: 'core' },
      { ticker: '7013.T', name: 'IHI',                reason: '航空エンジン・ロケットエンジン・防衛装備',            relevance: 'core' },
      { ticker: '5631.T', name: '日本製鋼所',          reason: '火砲・装甲鋼板・防衛向け特殊鋼',                    relevance: 'core' },
      { ticker: '6502.T', name: '東芝',               reason: '防衛電子機器・レーダー・通信システム',                relevance: 'core' },
      { ticker: '6479.T', name: 'ミネベアミツミ',      reason: '精密部品・防衛用モーター・センサー',                 relevance: 'supporting' },
      { ticker: '7733.T', name: 'オリンパス',          reason: '光学機器・防衛用精密光学',                          relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: '指揮通信システム・防衛情報システム',                  relevance: 'supporting' },
    ],
  },
  {
    id: 'shipbuilding-lng',
    keyword: '造船・LNG輸送・海洋',
    category: '産業・製造・防衛',
    themeId: 'shipbuilding',
    description: 'LNG運搬船・大型商船・海洋プラット フォームの建造・輸送',
    policyBasis: '造船産業基盤強化プログラム 官民1兆円 2030年シェア拡大目標',
    companies: [
      { ticker: '7011.T', name: '三菱重工業',          reason: '大型LNG船・軍艦建造の実績・造船復活戦略の中核',       relevance: 'core' },
      { ticker: '7012.T', name: '川崎重工業',          reason: 'LNG船・潜水艦・液化水素運搬船を手掛ける',            relevance: 'core' },
      { ticker: '9101.T', name: '日本郵船',            reason: '世界最大級海運・洋上風力設置船・LNG輸送',            relevance: 'core' },
      { ticker: '9104.T', name: '商船三井',            reason: 'LNG・石炭・鉄鉱石輸送大手。洋上風力も展開',          relevance: 'core' },
      { ticker: '9107.T', name: '川崎汽船',            reason: '海上コンテナ輸送・LNG輸送',                         relevance: 'supporting' },
      { ticker: '5401.T', name: '日本製鉄',            reason: '船舶用高張力鋼材供給',                              relevance: 'supporting' },
    ],
  },
  {
    id: 'autonomous-driving',
    keyword: '自動運転・モビリティDX',
    category: '産業・製造・防衛',
    themeId: 'ai-semiconductor',
    description: '自動運転レベル4・自律ロボット・MaaS・移動サービスDX',
    policyBasis: '自動運転レベル4解禁 2023年・地域限定無人走行サービス普及推進',
    companies: [
      { ticker: '7203.T', name: 'トヨタ自動車',        reason: '自動運転開発・ウーブン・シティ実証',                 relevance: 'core' },
      { ticker: '6902.T', name: 'デンソー',            reason: '自動運転センサー・ECU・制御モジュール',               relevance: 'core' },
      { ticker: '4425.T', name: 'Kudan',              reason: '自律移動AIの基幹技術（SLAM）ロボット向け',            relevance: 'core' },
      { ticker: '6701.T', name: 'NEC',                reason: '交通インフラAI・信号制御・MaaS基盤',                  relevance: 'supporting' },
      { ticker: '7012.T', name: '川崎重工業',          reason: '自律型無人機・ロボット開発',                        relevance: 'supporting' },
      { ticker: '6702.T', name: '富士通',              reason: '交通管制システム・スマートシティ',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'next-gen-telecom',
    keyword: '次世代通信・6G・IOWN',
    category: '産業・製造・防衛',
    themeId: 'digital-gov',
    description: '5G基地局・Beyond5G/6G・光電融合ネットワークの研究開発',
    policyBasis: 'Beyond5G推進コンソーシアム 政府支援2,000億円 2030年実用化',
    companies: [
      { ticker: '9432.T', name: 'NTT',                reason: '光電融合「IOWN」構想・6G研究の中核企業',              relevance: 'core' },
      { ticker: '9984.T', name: 'ソフトバンクG',       reason: '5G・衛星通信・AI通信の大規模展開',                   relevance: 'core' },
      { ticker: '9433.T', name: 'KDDI',               reason: '5G・ローカル5G・6G研究開発',                         relevance: 'core' },
      { ticker: '6701.T', name: 'NEC',                reason: 'Open RAN基地局装置・6G研究',                         relevance: 'core' },
      { ticker: '6502.T', name: '東芝',               reason: '通信デバイス・量子セキュア通信',                     relevance: 'supporting' },
      { ticker: '4307.T', name: '野村総合研究所',      reason: '通信DX・デジタルインフラコンサル',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'critical-minerals',
    keyword: '重要鉱物・資源確保',
    category: '産業・製造・防衛',
    themeId: 'economic-security',
    description: 'リチウム・コバルト・レアアース等の安定調達・国内精錬強化',
    policyBasis: '経済安保「特定重要物資」確保 経産省補助金 資源エネルギー庁予算拡充',
    companies: [
      { ticker: '5713.T', name: '住友金属鉱山',        reason: 'ニッケル・コバルト・金の採掘・製錬',                 relevance: 'core' },
      { ticker: '1605.T', name: 'INPEX',              reason: '天然ガス・石油・重要資源の権益確保',                 relevance: 'core' },
      { ticker: '5711.T', name: '三菱マテリアル',      reason: '銅・レアメタル精錬・リサイクル',                    relevance: 'core' },
      { ticker: '8001.T', name: '伊藤忠商事',          reason: '重要資源権益・レアアース調達',                      relevance: 'supporting' },
      { ticker: '8002.T', name: '丸紅',               reason: '鉱物資源開発・エネルギー資源確保',                   relevance: 'supporting' },
    ],
  },

  // ── 医療・バイオ ──────────────────────────────────────────────────────────
  {
    id: 'drug-discovery',
    keyword: '創薬・バイオ医薬',
    category: '医療・バイオ',
    themeId: 'healthcare',
    description: '抗体薬物複合体・mRNA医薬・AI創薬等の革新的医薬品開発',
    policyBasis: '創薬エコシステム形成促進 官民投資1兆円 2030年・AMED予算拡充',
    companies: [
      { ticker: '4519.T', name: '中外製薬',            reason: 'バイオ医薬・がん治療薬の国内最高ROE製薬企業',         relevance: 'core' },
      { ticker: '4568.T', name: '第一三共',            reason: 'ADC（抗体薬物複合体）で世界的成果',                  relevance: 'core' },
      { ticker: '4503.T', name: 'アステラス製薬',      reason: 'バイオ医薬・遺伝子治療薬開発',                      relevance: 'core' },
      { ticker: '4507.T', name: '塩野義製薬',          reason: '感染症・新興疾患向け革新薬開発',                    relevance: 'core' },
      { ticker: '4523.T', name: 'エーザイ',            reason: 'アルツハイマー薬「レケンビ」の世界展開',             relevance: 'core' },
      { ticker: '2158.T', name: 'FRONTEO',            reason: 'AI創薬支援・臨床データ解析エンジン',                 relevance: 'supporting' },
      { ticker: '4259.T', name: 'エクサウィザーズ',    reason: '創薬AI・医薬品探索プロセス最適化',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'medical-devices',
    keyword: '医療機器・手術支援ロボット',
    category: '医療・バイオ',
    themeId: 'healthcare',
    description: '内視鏡・手術ロボット・AI診断機器の開発・普及',
    policyBasis: '革新的医療機器・医療技術開発促進 AMED予算・医療機器産業ビジョン',
    companies: [
      { ticker: '7733.T', name: 'オリンパス',          reason: '内視鏡・外科手術機器で世界シェア60%超',               relevance: 'core' },
      { ticker: '4901.T', name: '富士フイルムHD',      reason: 'AI医療画像診断・内視鏡・CDMO',                      relevance: 'core' },
      { ticker: '6146.T', name: 'ディスコ',           reason: '医療用精密加工装置・医療部品製造',                   relevance: 'supporting' },
      { ticker: '6702.T', name: '富士通',              reason: '医療IT・病院情報システム',                          relevance: 'supporting' },
      { ticker: '2413.T', name: 'M3',                 reason: '医師向け情報・医療機器マーケティングDX',              relevance: 'supporting' },
    ],
  },
  {
    id: 'elderly-care',
    keyword: '介護・シニアケアDX',
    category: '医療・バイオ',
    themeId: 'healthcare',
    description: '介護ロボット・ICT活用による介護現場の人手不足対策',
    policyBasis: '介護ロボット・ICT活用推進 厚労省補助 2025年問題・介護人材不足対策',
    companies: [
      { ticker: '4259.T', name: 'エクサウィザーズ',    reason: '介護施設向けAIで最も政策と直結した企業の一つ',        relevance: 'core' },
      { ticker: '4480.T', name: 'メドレー',           reason: '介護DX・介護士採用プラットフォーム',                 relevance: 'core' },
      { ticker: '2413.T', name: 'M3',                 reason: '医師・介護職向け情報・DXプラットフォーム',            relevance: 'core' },
      { ticker: '6501.T', name: '日立製作所',          reason: '介護施設向けシステム・IoTセンサー',                  relevance: 'supporting' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: '介護記録電子化・自治体介護DX',                      relevance: 'supporting' },
    ],
  },

  // ── 社会・生活 ────────────────────────────────────────────────────────────
  {
    id: 'inbound-tourism',
    keyword: 'インバウンド・観光DX',
    category: '社会・生活',
    themeId: 'tourism',
    description: '訪日外国人6,000万人目標。観光地DX・多言語化・決済対応',
    policyBasis: '観光立国推進基本計画 2030年訪日客6,000万人・消費15兆円目標',
    companies: [
      { ticker: '9603.T', name: 'HIS',                reason: '旅行代理店・インバウンド旅行サービス',                relevance: 'core' },
      { ticker: '9202.T', name: 'ANAホールディングス', reason: '国際航空でインバウンド需要を直接取り込む',            relevance: 'core' },
      { ticker: '9201.T', name: 'JAL',                reason: '国際線・LCC展開でインバウンド拡大',                  relevance: 'core' },
      { ticker: '9101.T', name: '日本郵船',            reason: 'クルーズ船・海外富裕層向けインバウンド',              relevance: 'supporting' },
    ],
  },
  {
    id: 'foodtech',
    keyword: 'フードテック・スマート農業',
    category: '社会・生活',
    themeId: 'gx',
    description: '代替タンパク・スマート農機・フードロス削減・発酵技術',
    policyBasis: 'みどりの食料システム戦略 有機農業25%目標・フードテック官民協議会',
    companies: [
      { ticker: '2802.T', name: '味の素',              reason: '発酵・アミノ酸技術でフードテックをリード',            relevance: 'core' },
      { ticker: '2897.T', name: '日清食品HD',          reason: '代替タンパク・完全栄養食の研究開発',                 relevance: 'core' },
      { ticker: '6326.T', name: 'クボタ',              reason: '農業ロボット・スマート農機で食料DX推進',              relevance: 'core' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: '農業DX・農業データ管理プラットフォーム',              relevance: 'supporting' },
    ],
  },
  {
    id: 'disaster-prevention',
    keyword: '防災・国土強靱化',
    category: '社会・生活',
    themeId: 'shipbuilding',
    description: '堤防・橋梁・ダム等のインフラ老朽化対策・耐震補強・防災DX',
    policyBasis: '国土強靱化基本計画 5年間15兆円規模 2025〜2030年',
    companies: [
      { ticker: '1801.T', name: '大成建設',            reason: '防災インフラ・国土強靱化の大型工事を安定受注',        relevance: 'core' },
      { ticker: '1802.T', name: '大林組',              reason: '強靱化工事・洋上施工・防災土木大手',                 relevance: 'core' },
      { ticker: '1803.T', name: '清水建設',            reason: '耐震補強・老朽インフラ改修の大手ゼネコン',           relevance: 'core' },
      { ticker: '1812.T', name: '鹿島建設',            reason: '防災土木・大型インフラ工事',                        relevance: 'core' },
      { ticker: '6501.T', name: '日立製作所',          reason: '防災・危機管理情報システム',                        relevance: 'supporting' },
      { ticker: '6701.T', name: 'NEC',                reason: '防災情報・緊急通報システム',                        relevance: 'supporting' },
    ],
  },
  {
    id: 'content-ip',
    keyword: 'コンテンツ・IP輸出',
    category: '社会・生活',
    themeId: 'content',
    description: 'マンガ・アニメ・ゲームの海外展開。日本IP輸出収益20兆円目標',
    policyBasis: 'クールジャパン戦略 コンテンツ海外売上2033年20兆円目標',
    companies: [
      { ticker: '7974.T', name: '任天堂',              reason: 'マリオ・ゼルダ等世界的IPを持つゲーム王者',            relevance: 'core' },
      { ticker: '7832.T', name: 'バンダイナムコHD',    reason: 'アニメ・ゲーム・玩具の複合IPグローバル展開',          relevance: 'core' },
      { ticker: '9684.T', name: 'スクウェア・エニックス', reason: 'FF・DQ等グローバルRPGIPを多数保有',               relevance: 'core' },
      { ticker: '9697.T', name: 'カプコン',            reason: 'モンハン・バイオハザードのIP輸出好調',               relevance: 'core' },
      { ticker: '9468.T', name: 'KADOKAWA',            reason: 'マンガ・アニメ・Webtoon海外展開を積極化',            relevance: 'core' },
      { ticker: '4751.T', name: 'サイバーエージェント', reason: 'AbemaTV・ゲームでデジタルコンテンツ配信',           relevance: 'supporting' },
      { ticker: '2432.T', name: 'DeNA',               reason: 'モバイルゲーム・プロ野球コンテンツ',                 relevance: 'supporting' },
    ],
  },
  {
    id: 'edtech-childcare',
    keyword: '子育て支援・EdTech',
    category: '社会・生活',
    themeId: 'childcare',
    description: '保育DX・教育コンテンツ・少子化対策・育児支援アプリ',
    policyBasis: 'こども家庭庁 子育て支援3.6兆円 2028年まで・保育DX推進',
    companies: [
      { ticker: '4194.T', name: 'Visional',           reason: '人材マッチングで女性・育児後の就労支援',              relevance: 'core' },
      { ticker: '4686.T', name: 'ジャストシステム',    reason: '教育ソフト・学習塾向けシステム普及',                 relevance: 'core' },
      { ticker: '2432.T', name: 'DeNA',               reason: '子育てアプリ・育児支援サービス',                    relevance: 'supporting' },
      { ticker: '9613.T', name: 'NTTデータ',           reason: '自治体保育DXシステム',                             relevance: 'supporting' },
    ],
  },
  {
    id: 'smart-city',
    keyword: 'スマートシティ・地方創生',
    category: '社会・生活',
    themeId: 'digital-gov',
    description: 'デジタル田園都市・地方都市のDX・データ連携基盤整備',
    policyBasis: 'デジタル田園都市国家構想 交付金1,000億円規模 2027年全国展開',
    companies: [
      { ticker: '9613.T', name: 'NTTデータ',           reason: 'スマートシティ・都市OSの主要システムインテグレーター',  relevance: 'core' },
      { ticker: '6502.T', name: '東芝',               reason: '地域エネルギー管理・スマートグリッド',               relevance: 'core' },
      { ticker: '6501.T', name: '日立製作所',          reason: '都市OS・社会インフラDX',                           relevance: 'core' },
      { ticker: '1802.T', name: '大林組',              reason: 'スマートタウン開発・街区整備',                      relevance: 'supporting' },
      { ticker: '9432.T', name: 'NTT',                reason: 'デジタル田園都市インフラ・光回線展開',               relevance: 'supporting' },
    ],
  },

  // ── 追加キーワード ─────────────────────────────────────────────────────────
  {
    id: 'drone',
    keyword: 'ドローン・空飛ぶクルマ',
    category: '産業・製造・防衛',
    themeId: 'aerospace',
    description: '物流・農業・インフラ点検・防衛向けドローン及びeVTOL開発',
    policyBasis: '改正航空法レベル4解禁（2022年）・ドローン新産業創出戦略・防衛無人機調達',
    companies: [
      { ticker: '6232.T', name: 'ACSL',               reason: '国産ドローン専業メーカー。防衛・物流・農業向け',        relevance: 'core' },
      { ticker: '7272.T', name: 'ヤマハ発動機',        reason: '農業用無人ヘリ・ドローンの国内草分け企業',            relevance: 'core' },
      { ticker: '4755.T', name: '楽天グループ',        reason: '楽天エアデリバリーでドローン配送を商用展開',           relevance: 'core' },
      { ticker: '9202.T', name: 'ANA HD',             reason: 'ドローン物流・空飛ぶクルマ事業開発',                  relevance: 'core' },
      { ticker: '9735.T', name: 'セコム',              reason: 'ドローン警備・自律巡回セキュリティサービス',           relevance: 'supporting' },
      { ticker: '6503.T', name: '三菱電機',            reason: 'ドローン通信・管制・センサーシステム',                relevance: 'supporting' },
      { ticker: '6594.T', name: 'ニデック',            reason: 'ドローン用小型高効率モーター・駆動系供給',            relevance: 'supporting' },
      { ticker: '9432.T', name: 'NTT',                reason: 'ドローン運航管理・セルラードローン通信基盤',           relevance: 'supporting' },
      { ticker: '7011.T', name: '三菱重工業',          reason: '防衛向け無人機・eVTOL研究開発',                      relevance: 'supporting' },
    ],
  },
  {
    id: 'methanation-process',
    keyword: 'メタネーションプロセス技術',
    category: 'エネルギー・GX',
    themeId: 'gx',
    description: 'CO₂メタン化プラント設計・触媒・EPC。既存ガスインフラ転用の鍵',
    policyBasis: 'GI基金メタネーション3,000億円・経産省2030年都市ガス1%混入商用化',
    companies: [
      { ticker: '1963.T', name: '日揮HD',              reason: 'メタネーション・水素製造プラントのEPC最大手',          relevance: 'core' },
      { ticker: '6366.T', name: '千代田化工建設',      reason: '合成燃料・水素・メタネーション設備設計',              relevance: 'core' },
      { ticker: '6330.T', name: '東洋エンジニアリング', reason: '化学プラント・合成ガスプロセス技術',                 relevance: 'core' },
      { ticker: '4188.T', name: '三菱ケミカルG',       reason: 'CO₂還元触媒・機能化学素材の研究開発',               relevance: 'core' },
      { ticker: '4042.T', name: '東ソー',              reason: 'メタネーション用ゼオライト系触媒の製造',              relevance: 'core' },
      { ticker: '4005.T', name: '住友化学',            reason: '合成ガス転換プロセス向け触媒・化学品供給',            relevance: 'supporting' },
      { ticker: '7011.T', name: '三菱重工業',          reason: 'メタネーション・CCUS大型プラント建設・統合',          relevance: 'supporting' },
      { ticker: '7013.T', name: 'IHI',                reason: 'メタネーション装置・アンモニア合成設備製造',           relevance: 'supporting' },
    ],
  },

  // ── 農業・食・海洋 ────────────────────────────────────────────────────────────
  {
    id: 'smart-agriculture',
    keyword: 'スマート農業・農業DX',
    category: '農業・食・海洋',
    themeId: 'gx',
    description: 'GPS農機・ドローン農薬散布・データ農業による生産性向上',
    policyBasis: 'スマート農業推進法（2024年成立）・農業経営基盤強化促進法改正',
    companies: [
      { ticker: '6301.T', name: 'コマツ',              reason: '農業機械・スマート農機の自動化・ICT化推進',            relevance: 'core' },
      { ticker: '6326.T', name: 'クボタ',              reason: '自動運転農機・農業データプラットフォーム展開',          relevance: 'core' },
      { ticker: '7272.T', name: 'ヤマハ発動機',        reason: '農薬散布ドローン・農業用無人ヘリの草分け',            relevance: 'core' },
      { ticker: '4739.T', name: 'CTC（伊藤忠テクノ）', reason: '農業IoTソリューション・センサーデータ活用',           relevance: 'supporting' },
      { ticker: '2282.T', name: '日本ハム',            reason: 'スマート畜産・データ飼育管理で食料安定供給',          relevance: 'supporting' },
    ],
  },
  {
    id: 'marine-aquaculture',
    keyword: '海洋養殖・水産業強化',
    category: '農業・食・海洋',
    themeId: 'shipbuilding',
    description: '陸上・沖合養殖の拡大、水産資源管理のDX・スマート化',
    policyBasis: '水産業振興基本計画・海業振興法（2023年成立）・養殖業成長産業化戦略',
    companies: [
      { ticker: '1332.T', name: '日本水産',            reason: '養殖事業拡大・水産加工DX・サーモン国内養殖',          relevance: 'core' },
      { ticker: '1333.T', name: 'マルハニチロ',        reason: '養殖・水産資源管理・海外漁業権拡大',                  relevance: 'core' },
      { ticker: '6232.T', name: 'ACSL',               reason: 'ドローンによる養殖場監視・水中調査活用',              relevance: 'supporting' },
      { ticker: '6326.T', name: 'クボタ',              reason: '水産養殖向け水質センサー・IoT管理',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'food-export',
    keyword: '農産物輸出・フードバリューチェーン',
    category: '農業・食・海洋',
    themeId: 'tourism',
    description: '日本食材・加工食品の海外展開、GFP農林水産物輸出体制整備',
    policyBasis: '農林水産物・食品輸出額5兆円目標（2030年）・GFP体制拡充',
    companies: [
      { ticker: '2897.T', name: '日清食品HD',          reason: '海外展開加速・アジア向けインスタント食品輸出',         relevance: 'core' },
      { ticker: '2269.T', name: '明治HD',              reason: '乳製品・菓子の海外輸出拡大・アジア市場開拓',          relevance: 'core' },
      { ticker: '2914.T', name: 'JT',                  reason: '農産物輸出関連・海外食品ブランド展開',               relevance: 'supporting' },
      { ticker: '8058.T', name: '三菱商事',            reason: '農産物輸出商社機能・フードバリューチェーン構築',       relevance: 'supporting' },
    ],
  },
  {
    id: 'forestry-dx',
    keyword: '林業DX・木材産業',
    category: '農業・食・海洋',
    themeId: 'gx',
    description: '国産木材活用・木造建築推進・林業ICT化による資源循環',
    policyBasis: '林業・木材産業グリーン成長実現戦略・脱炭素先行地域での木材活用',
    companies: [
      { ticker: '1911.T', name: '住友林業',            reason: '国産木材活用・木造建築・林業DXの総合企業',            relevance: 'core' },
      { ticker: '1925.T', name: '大和ハウス工業',      reason: '木造住宅拡大・ZEH・サプライチェーン整備',            relevance: 'core' },
      { ticker: '7911.T', name: 'TOPPAN HD',           reason: '木質材料・バイオマス素材の機能化製品',               relevance: 'supporting' },
    ],
  },

  // ── インフラ・建設・物流 ──────────────────────────────────────────────────────
  {
    id: 'construction-dx',
    keyword: '建設DX・BIM/CIM',
    category: 'インフラ・建設・物流',
    themeId: 'digital-gov',
    description: '3D設計（BIM/CIM）の義務化、建設現場の自動化・デジタル管理',
    policyBasis: '国土交通省BIM/CIM義務化（2025年〜）・建設業DX推進プラン',
    companies: [
      { ticker: '9613.T', name: 'NTTデータ',           reason: '建設BIM/CIMシステム・スマートコンストラクション',      relevance: 'core' },
      { ticker: '4840.T', name: 'トレンドマイクロ',    reason: '建設IoT・現場セキュリティ管理',                      relevance: 'supporting' },
      { ticker: '1803.T', name: '清水建設',            reason: 'BIM活用・建設ロボット・スマート施工先進企業',         relevance: 'core' },
      { ticker: '1802.T', name: '大林組',              reason: 'AIドローン点検・建設DX・無人化施工',                 relevance: 'core' },
      { ticker: '1801.T', name: '大成建設',            reason: 'BIM統合管理・建設現場自動化技術',                    relevance: 'core' },
      { ticker: '6301.T', name: 'コマツ',              reason: 'ICT建機・スマートコンストラクション世界展開',          relevance: 'core' },
    ],
  },
  {
    id: 'logistics-dx',
    keyword: '物流DX・自動化倉庫',
    category: 'インフラ・建設・物流',
    themeId: 'digital-gov',
    description: '2024年問題対応、物流センター自動化・配送最適化・ラストマイル',
    policyBasis: '物流革新に向けた政策パッケージ（2023年）・流通業務効率化促進法改正',
    companies: [
      { ticker: '6367.T', name: 'ダイキン工業',        reason: '物流倉庫向け冷凍・空調の省エネ自動化',               relevance: 'supporting' },
      { ticker: '6506.T', name: '安川電機',            reason: '物流ロボット・ピッキング自動化システム',              relevance: 'core' },
      { ticker: '6954.T', name: 'ファナック',          reason: '産業ロボット・倉庫自動化ソリューション',              relevance: 'core' },
      { ticker: '9064.T', name: 'ヤマトHD',            reason: '物流DX・宅配自動化・ラストマイル効率化',             relevance: 'core' },
      { ticker: '9065.T', name: '山九',                reason: '物流プラットフォーム・産業物流DX',                   relevance: 'supporting' },
      { ticker: '4755.T', name: '楽天グループ',        reason: 'ドローン配送・物流データプラットフォーム',            relevance: 'supporting' },
    ],
  },
  {
    id: 'water-infrastructure',
    keyword: '水インフラ・上下水道強靱化',
    category: 'インフラ・建設・物流',
    themeId: 'digital-gov',
    description: '老朽化する上下水道の更新・IoT監視・広域化・民間活用',
    policyBasis: '水循環基本計画・上下水道法改正（広域化・民間活用）2030年代更新ピーク',
    companies: [
      { ticker: '6370.T', name: '栗田工業',            reason: '水処理装置・産業用水管理・IoT水質監視',              relevance: 'core' },
      { ticker: '6361.T', name: '荏原製作所',          reason: 'ポンプ・水処理機器の国内最大手',                     relevance: 'core' },
      { ticker: '5333.T', name: '日本碍子',            reason: '水処理フィルター・セラミック膜モジュール',            relevance: 'core' },
      { ticker: '1803.T', name: '清水建設',            reason: '上下水道インフラ更新・老朽管路改修',                 relevance: 'supporting' },
      { ticker: '9432.T', name: 'NTT',                reason: 'IoT水道管監視・漏水検知スマートメーター',             relevance: 'supporting' },
    ],
  },
  {
    id: 'housing-renovation',
    keyword: '空き家対策・住宅リノベーション',
    category: 'インフラ・建設・物流',
    themeId: 'digital-gov',
    description: '空き家900万戸問題、中古住宅流通・リノベ促進・不動産DX',
    policyBasis: '空き家特措法大改正（2023年）・住宅リノベーション推進協議会・不動産DX',
    companies: [
      { ticker: '3569.T', name: 'セキスイハイム',      reason: 'リノベ事業・ZEH改修・中古住宅再生',                  relevance: 'core' },
      { ticker: '1925.T', name: '大和ハウス工業',      reason: '空き家活用・賃貸管理DX・リノベ住宅',                 relevance: 'core' },
      { ticker: '3289.T', name: '東急不動産HD',        reason: '中古マンション再生・リノベ流通プラットフォーム',      relevance: 'core' },
      { ticker: '2120.T', name: 'LIFULL',             reason: '不動産ポータル・空き家バンク・住宅DX',              relevance: 'core' },
      { ticker: '3627.T', name: 'ネクスト',            reason: '不動産DX・中古住宅マッチング',                      relevance: 'supporting' },
    ],
  },

  // ── 金融・経済安全保障 ────────────────────────────────────────────────────────
  {
    id: 'gx-finance',
    keyword: 'GX金融・グリーンボンド',
    category: '金融・経済安全保障',
    themeId: 'gx',
    description: 'GX経済移行債・グリーンボンド・トランジションファイナンス',
    policyBasis: 'GX経済移行債20兆円発行（2023年〜）・GXリーグ・ESG情報開示義務化',
    companies: [
      { ticker: '8306.T', name: '三菱UFJ FG',         reason: 'グリーンボンド引受・ESGファイナンス国内最大手',        relevance: 'core' },
      { ticker: '8316.T', name: '三井住友FG',          reason: 'トランジションファイナンス・GX関連融資拡大',          relevance: 'core' },
      { ticker: '8411.T', name: 'みずほFG',            reason: 'サステナビリティ債・GX支援融資',                    relevance: 'core' },
      { ticker: '8591.T', name: 'オリックス',          reason: '再エネ投資・GXプロジェクトファイナンス',              relevance: 'core' },
      { ticker: '8604.T', name: '野村HD',              reason: 'グリーンボンド引受・ESGインデックス商品',            relevance: 'supporting' },
    ],
  },
  {
    id: 'fintech-digital-yen',
    keyword: 'デジタル円・FinTech決済',
    category: '金融・経済安全保障',
    themeId: 'digital-gov',
    description: '日銀デジタル円実証・キャッシュレス80%目標・オープンバンキング',
    policyBasis: '日銀デジタル円パイロット実験（2023年〜）・キャッシュレス推進法',
    companies: [
      { ticker: '3994.T', name: 'マネーフォワード',    reason: 'オープンバンキングAPI・家計・企業DX決済基盤',         relevance: 'core' },
      { ticker: '4478.T', name: 'freee',              reason: 'キャッシュレス・電子決済対応クラウド会計',            relevance: 'core' },
      { ticker: '4443.T', name: 'Sansan',             reason: '電子契約・請求書のデジタル化推進',                   relevance: 'core' },
      { ticker: '3769.T', name: 'GMOペイメントGW',    reason: '決済インフラ・デジタル通貨技術開発',                 relevance: 'core' },
      { ticker: '4385.T', name: 'メルカリ',            reason: 'メルペイ・デジタル決済・資産運用DX',                relevance: 'supporting' },
      { ticker: '8306.T', name: '三菱UFJ FG',         reason: 'デジタル通貨（Progmat）・銀行DX',                   relevance: 'supporting' },
    ],
  },
  {
    id: 'supply-chain-security',
    keyword: 'サプライチェーン強靱化・重要物資',
    category: '金融・経済安全保障',
    themeId: 'economic-security',
    description: '特定重要物資12品目の国内確保、調達先多元化・備蓄支援',
    policyBasis: '経済安全保障推進法（2022年）・特定重要物資確保支援・半導体等備蓄補助',
    companies: [
      { ticker: '8001.T', name: '伊藤忠商事',          reason: '希少資源調達・サプライチェーン多元化商社機能',         relevance: 'core' },
      { ticker: '8031.T', name: '三井物産',            reason: '重要鉱物・LNG・食料の安定調達ネットワーク',          relevance: 'core' },
      { ticker: '5713.T', name: '住友金属鉱山',        reason: '国内製錬・ニッケル・コバルト等重要鉱物確保',          relevance: 'core' },
      { ticker: '3436.T', name: 'SUMCO',              reason: '半導体シリコンウェーハ国内供給の中核企業',            relevance: 'core' },
      { ticker: '4063.T', name: '信越化学工業',        reason: '半導体素材・塩ビ国内製造の経済安保貢献',             relevance: 'supporting' },
    ],
  },
  {
    id: 'undersea-cable-security',
    keyword: '経済安保・海底ケーブル・宇宙',
    category: '金融・経済安全保障',
    themeId: 'economic-security',
    description: '海底通信ケーブル保全・衛星通信代替・宇宙安全保障',
    policyBasis: '経済安全保障推進法・重要インフラ保護・宇宙安全保障戦略（2022年）',
    companies: [
      { ticker: '9432.T', name: 'NTT',                reason: '海底ケーブル敷設・保守・国際通信インフラ',            relevance: 'core' },
      { ticker: '5803.T', name: '住友電工',            reason: '海底ケーブル製造・光ファイバー国内生産',              relevance: 'core' },
      { ticker: '6701.T', name: 'NEC',                reason: '海底ケーブルシステム・衛星通信端末製造',              relevance: 'core' },
      { ticker: '7011.T', name: '三菱重工業',          reason: '宇宙安全保障・防衛衛星・ミサイル防衛',               relevance: 'supporting' },
      { ticker: '9348.T', name: 'ispace',             reason: '宇宙利用・月面資源安全保障への貢献',                  relevance: 'supporting' },
    ],
  },

  // ── 環境・循環・素材 ──────────────────────────────────────────────────────────
  {
    id: 'ccus-carbon-recycle',
    keyword: 'CCUS・カーボンリサイクル',
    category: '環境・循環・素材',
    themeId: 'gx',
    description: 'CO₂回収・貯留・利用（CCUS）。排出産業の脱炭素化に不可欠な技術',
    policyBasis: 'CCS事業法（2024年成立）・カーボンリサイクル技術ロードマップ・GI基金',
    companies: [
      { ticker: '1963.T', name: '日揮HD',              reason: 'CCSプラント設計・CO₂回収設備EPC最大手',              relevance: 'core' },
      { ticker: '1605.T', name: 'INPEX',              reason: 'CCS付きガス田・海底CO₂貯留プロジェクト',             relevance: 'core' },
      { ticker: '5019.T', name: '出光興産',            reason: 'CCS・CO₂有効利用・脱炭素燃料転換',                  relevance: 'core' },
      { ticker: '7011.T', name: '三菱重工業',          reason: 'CO₂回収装置（KM CDR Process）の国際展開',           relevance: 'core' },
      { ticker: '4188.T', name: '三菱ケミカルG',       reason: 'CO₂からの合成燃料・化学品製造触媒研究',              relevance: 'supporting' },
      { ticker: '7013.T', name: 'IHI',                reason: 'CO₂直接空気回収（DAC）装置研究開発',                 relevance: 'supporting' },
    ],
  },
  {
    id: 'circular-economy',
    keyword: 'サーキュラーエコノミー・廃棄物DX',
    category: '環境・循環・素材',
    themeId: 'gx',
    description: '廃棄物の資源化・リサイクルDX・プラスチック資源循環',
    policyBasis: 'プラスチック資源循環法・循環経済推進法（2025年施行予定）',
    companies: [
      { ticker: '6366.T', name: '千代田化工建設',      reason: '廃プラ化学リサイクル・廃棄物→燃料変換設備',          relevance: 'core' },
      { ticker: '5334.T', name: '日本特殊陶業',        reason: 'セラミック廃熱回収・産業廃棄物ゼロ素材',             relevance: 'supporting' },
      { ticker: '4042.T', name: '東ソー',              reason: '廃プラ再生触媒・塩ビリサイクル技術',                 relevance: 'core' },
      { ticker: '4901.T', name: '富士フイルムHD',      reason: '廃フィルム・電子廃棄物のリサイクル',                 relevance: 'supporting' },
      { ticker: '5401.T', name: '日本製鉄',            reason: 'スクラップ電炉化・鉄スクラップ循環利用拡大',         relevance: 'core' },
    ],
  },
  {
    id: 'advanced-materials',
    keyword: '先端素材・次世代材料',
    category: '環境・循環・素材',
    themeId: 'economic-security',
    description: 'CNF・炭素繊維・高機能セラミック・半導体素材の国内製造強化',
    policyBasis: 'ナノテク・素材イノベーション推進戦略・経済安保（素材サプライチェーン）',
    companies: [
      { ticker: '3405.T', name: '東レ',               reason: '炭素繊維（トレカ）世界シェア1位・次世代素材',          relevance: 'core' },
      { ticker: '4063.T', name: '信越化学工業',        reason: '半導体シリコン・高機能性ポリマー素材',               relevance: 'core' },
      { ticker: '5333.T', name: '日本碍子',            reason: '高機能セラミック・EV用電池素材・フィルター',          relevance: 'core' },
      { ticker: '5334.T', name: '日本特殊陶業',        reason: 'セラミックパッケージ・スパークプラグ代替素材',        relevance: 'core' },
      { ticker: '4631.T', name: 'DIC',                reason: '機能性顔料・電子材料用特殊素材',                    relevance: 'supporting' },
      { ticker: '4185.T', name: 'JSR',                reason: '半導体フォトレジスト・先端電子材料',                  relevance: 'core' },
    ],
  },
  {
    id: 'ammonia-next-fuel',
    keyword: 'アンモニア・次世代燃料',
    category: '環境・循環・素材',
    themeId: 'gx',
    description: 'アンモニア発電混焼・SAF（持続可能航空燃料）・e-methane以外の次世代燃料',
    policyBasis: 'アンモニア産業戦略（2023年）・SAF導入促進法・GI基金アンモニア分野',
    companies: [
      { ticker: '7013.T', name: 'IHI',                reason: 'アンモニア専焼バーナー・混焼発電装置の国内先頭',       relevance: 'core' },
      { ticker: '4004.T', name: '昭和電工（レゾナック）', reason: 'グリーンアンモニア製造・水素・アンモニア統合',     relevance: 'core' },
      { ticker: '9101.T', name: '日本郵船',            reason: 'アンモニア燃料船・SAF活用の海運脱炭素',              relevance: 'core' },
      { ticker: '9107.T', name: '川崎汽船',            reason: 'アンモニア・液化水素輸送船の開発・運航',             relevance: 'core' },
      { ticker: '5401.T', name: '日本製鉄',            reason: '水素・アンモニア還元製鉄プロセス研究',               relevance: 'supporting' },
      { ticker: '1963.T', name: '日揮HD',              reason: 'グリーンアンモニア製造プラント設計・EPC',            relevance: 'supporting' },
    ],
  },
]

// ── Helpers ─────────────────────────────────────────────────────────────────

export const KEYWORD_CATEGORIES: KeywordCategory[] = [
  'AI・デジタル',
  'エネルギー・GX',
  '産業・製造・防衛',
  '医療・バイオ',
  '社会・生活',
  '農業・食・海洋',
  'インフラ・建設・物流',
  '金融・経済安全保障',
  '環境・循環・素材',
]

export function getKeywordsByCategory(category: KeywordCategory): MarketKeyword[] {
  return MARKET_KEYWORDS.filter(k => k.category === category)
}

export function getCompaniesByKeywords(
  keywordIds: string[],
): { keyword: MarketKeyword; companies: KeywordCompany[] }[] {
  return MARKET_KEYWORDS
    .filter(k => keywordIds.includes(k.id))
    .map(k => ({ keyword: k, companies: k.companies }))
}

/** Deduplicated list of all tickers referenced across all keywords */
export function getAllKeywordCompanyTickers(): string[] {
  const seen = new Set<string>()
  for (const kw of MARKET_KEYWORDS) {
    for (const c of kw.companies) seen.add(c.ticker)
  }
  return Array.from(seen)
}
