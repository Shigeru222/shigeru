import type { BenefitType, CandidateStock } from './candidate-stocks'

interface ThemeMatch {
  themeId: string
  benefitType: BenefitType
  reason: string
}

// Maps Yahoo Finance industry strings → policy theme matches
const INDUSTRY_THEME_MAP: Record<string, ThemeMatch[]> = {
  // ── AI・半導体 ─────────────────────────────────────────────────
  'Semiconductors': [
    { themeId: 'ai-semiconductor', benefitType: 'primary', reason: '半導体製造・AIチップ開発' },
  ],
  'Semiconductor Equipment & Materials': [
    { themeId: 'ai-semiconductor', benefitType: 'primary', reason: '半導体製造装置・材料' },
  ],
  'Electronic Equipment & Parts': [
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: '電子部品・半導体関連製品' },
  ],
  'Scientific & Technical Instruments': [
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: '精密計測・半導体検査装置' },
  ],

  // ── デジタル・DX ───────────────────────────────────────────────
  'Software—Application': [
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: 'AIソフトウェア・業務アプリ' },
    { themeId: 'digital-gov', benefitType: 'primary', reason: 'デジタル行政・SaaSソリューション' },
  ],
  'Software—Infrastructure': [
    { themeId: 'digital-gov', benefitType: 'primary', reason: 'クラウドインフラ・DX基盤' },
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: 'AI基盤ソフトウェア' },
  ],
  'Information Technology Services': [
    { themeId: 'digital-gov', benefitType: 'primary', reason: 'ITサービス・行政DX' },
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: 'AIソリューション提供' },
  ],
  'Internet Content & Information': [
    { themeId: 'digital-gov', benefitType: 'secondary', reason: 'デジタルサービス・情報流通' },
    { themeId: 'content', benefitType: 'secondary', reason: 'デジタルコンテンツ配信' },
  ],
  'Computer Hardware': [
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: 'コンピュータハードウェア・AIサーバー' },
  ],
  'Communication Equipment': [
    { themeId: 'digital-gov', benefitType: 'enabler', reason: '通信インフラ・5G設備' },
    { themeId: 'economic-security', benefitType: 'secondary', reason: '重要通信インフラの国産化' },
  ],

  // ── 医療・ヘルスケア ──────────────────────────────────────────
  'Drug Manufacturers—General': [
    { themeId: 'healthcare', benefitType: 'primary', reason: '医薬品製造・創薬開発' },
  ],
  'Drug Manufacturers—Specialty & Generic': [
    { themeId: 'healthcare', benefitType: 'primary', reason: '専門医薬品・後発品' },
  ],
  'Medical Devices': [
    { themeId: 'healthcare', benefitType: 'primary', reason: '医療機器製造・ヘルスDX' },
  ],
  'Medical Care Facilities': [
    { themeId: 'healthcare', benefitType: 'secondary', reason: '医療・介護サービス' },
  ],
  'Biotechnology': [
    { themeId: 'healthcare', benefitType: 'primary', reason: 'バイオテクノロジー・創薬研究' },
  ],
  'Health Information Services': [
    { themeId: 'healthcare', benefitType: 'primary', reason: '医療IT・ヘルスDX' },
    { themeId: 'digital-gov', benefitType: 'secondary', reason: '電子カルテ・医療DX推進' },
  ],
  'Diagnostics & Research': [
    { themeId: 'healthcare', benefitType: 'primary', reason: '診断薬・医療研究' },
  ],
  'Pharmaceutical Retailers': [
    { themeId: 'healthcare', benefitType: 'secondary', reason: '医薬品流通・ヘルスケア' },
  ],

  // ── 防衛・経済安全保障 ────────────────────────────────────────
  'Aerospace & Defense': [
    { themeId: 'defense-security', benefitType: 'primary', reason: '防衛装備品・安全保障産業' },
    { themeId: 'aerospace', benefitType: 'primary', reason: '航空機・宇宙システム' },
  ],

  // ── 造船・海運 ────────────────────────────────────────────────
  'Marine Shipping': [
    { themeId: 'shipbuilding', benefitType: 'secondary', reason: '海上物流・LNG輸送' },
  ],
  'Specialty Industrial Machinery': [
    { themeId: 'shipbuilding', benefitType: 'enabler', reason: '船舶用機械・重機製造' },
    { themeId: 'aerospace', benefitType: 'enabler', reason: '産業機械・特殊装置' },
  ],

  // ── GX・エネルギー ────────────────────────────────────────────
  'Utilities—Regulated Electric': [
    { themeId: 'gx', benefitType: 'secondary', reason: 'グリーン電力・再エネ移行' },
  ],
  'Utilities—Independent Power Producers': [
    { themeId: 'gx', benefitType: 'primary', reason: '独立発電・再エネ発電' },
  ],
  'Solar': [
    { themeId: 'gx', benefitType: 'primary', reason: '太陽光発電・クリーンエネルギー' },
  ],
  'Oil & Gas Refining & Marketing': [
    { themeId: 'gx', benefitType: 'secondary', reason: 'エネルギー転換・SAF燃料' },
  ],
  'Specialty Chemicals': [
    { themeId: 'gx', benefitType: 'secondary', reason: '機能材料・GX対応化学品' },
    { themeId: 'ai-semiconductor', benefitType: 'enabler', reason: '半導体・電池材料' },
  ],
  'Electrical Equipment & Parts': [
    { themeId: 'gx', benefitType: 'secondary', reason: '電力設備・省エネ機器' },
  ],
  'Auto Manufacturers': [
    { themeId: 'gx', benefitType: 'primary', reason: 'EV・燃料電池車の開発製造' },
  ],
  'Auto Parts': [
    { themeId: 'gx', benefitType: 'secondary', reason: 'EV部品・自動車GX対応' },
  ],

  // ── コンテンツ ────────────────────────────────────────────────
  'Electronic Gaming & Multimedia': [
    { themeId: 'content', benefitType: 'primary', reason: 'ゲーム・エンタメコンテンツ開発' },
  ],
  'Entertainment': [
    { themeId: 'content', benefitType: 'primary', reason: 'エンターテイメントコンテンツ' },
  ],
  'Media—Diversified': [
    { themeId: 'content', benefitType: 'secondary', reason: 'メディア・コンテンツ事業' },
  ],
  'Publishing': [
    { themeId: 'content', benefitType: 'secondary', reason: '出版・マンガ・IP展開' },
  ],
  'Advertising Agencies': [
    { themeId: 'content', benefitType: 'enabler', reason: 'デジタル広告・クリエイティブ' },
  ],
  'Broadcasting': [
    { themeId: 'content', benefitType: 'secondary', reason: '放送・映像コンテンツ' },
  ],

  // ── 観光・インバウンド ─────────────────────────────────────────
  'Hotels & Motels': [
    { themeId: 'tourism', benefitType: 'primary', reason: 'ホテル・宿泊施設' },
  ],
  'Resorts & Casinos': [
    { themeId: 'tourism', benefitType: 'primary', reason: 'リゾート・IR事業' },
  ],
  'Airlines': [
    { themeId: 'tourism', benefitType: 'secondary', reason: 'インバウンド航空需要の恩恵' },
  ],
  'Travel Services': [
    { themeId: 'tourism', benefitType: 'primary', reason: '旅行サービス・観光DX' },
  ],
  'Restaurants': [
    { themeId: 'tourism', benefitType: 'secondary', reason: 'インバウンド飲食消費' },
  ],
  'Leisure': [
    { themeId: 'tourism', benefitType: 'secondary', reason: 'レジャー・アミューズメント' },
  ],

  // ── 少子化・子育て ────────────────────────────────────────────
  'Education & Training Services': [
    { themeId: 'childcare', benefitType: 'secondary', reason: '教育・保育サービス' },
  ],

  // ── 量子・核融合 ──────────────────────────────────────────────
  // Yahoo Finance does not have a specific industry for quantum computing;
  // falls back to sector-level mapping below.
}

// Sector-level fallback when industry is not found
const SECTOR_THEME_MAP: Record<string, ThemeMatch[]> = {
  'Technology': [
    { themeId: 'ai-semiconductor', benefitType: 'secondary', reason: 'テクノロジーセクター・AI/IT関連' },
  ],
  'Healthcare': [
    { themeId: 'healthcare', benefitType: 'secondary', reason: 'ヘルスケアセクター' },
  ],
  'Industrials': [
    { themeId: 'gx', benefitType: 'secondary', reason: '産業GX・インフラ関連' },
  ],
  'Consumer Discretionary': [
    { themeId: 'content', benefitType: 'secondary', reason: '消費・コンテンツ関連' },
  ],
  'Communication Services': [
    { themeId: 'content', benefitType: 'secondary', reason: 'コミュニケーション・コンテンツ' },
    { themeId: 'digital-gov', benefitType: 'secondary', reason: 'デジタル通信インフラ' },
  ],
  'Energy': [
    { themeId: 'gx', benefitType: 'secondary', reason: 'エネルギー転換・GX' },
  ],
  'Utilities': [
    { themeId: 'gx', benefitType: 'secondary', reason: 'グリーン電力・公益事業' },
  ],
  'Basic Materials': [
    { themeId: 'gx', benefitType: 'secondary', reason: '素材・GX材料関連' },
  ],
  'Financial Services': [
    { themeId: 'digital-gov', benefitType: 'enabler', reason: 'フィンテック・金融DX' },
  ],
}

export function inferThemesFromIndustry(
  sector: string | null | undefined,
  industry: string | null | undefined,
): ThemeMatch[] {
  if (industry && INDUSTRY_THEME_MAP[industry]) {
    return INDUSTRY_THEME_MAP[industry]
  }
  if (sector && SECTOR_THEME_MAP[sector]) {
    return SECTOR_THEME_MAP[sector]
  }
  return [{ themeId: 'digital-gov', benefitType: 'enabler', reason: '東証上場・DX関連' }]
}

export function createDynamicCandidateStock(
  ticker: string,
  name: string,
  sector: string | null | undefined,
  industry: string | null | undefined,
  marketCap?: number | null,
): CandidateStock {
  const themes = inferThemesFromIndustry(sector, industry)

  let marketCapTier: 'large' | 'mid' | 'small' = 'mid'
  if (marketCap != null) {
    if (marketCap >= 1e12) marketCapTier = 'large'
    else if (marketCap >= 1e11) marketCapTier = 'mid'
    else marketCapTier = 'small'
  }

  return {
    ticker,
    name,
    themes,
    sector: industry ?? sector ?? '—',
    marketCapTier,
  }
}
