import yf from '@/lib/stock/yahoo-finance'
import { NextRequest, NextResponse } from 'next/server'
import { MARKET_KEYWORDS, KeywordCompany, MarketKeyword } from '@/lib/stock/market-keywords'

export interface Screener2Result {
  ticker: string
  name: string
  keywords: { id: string; keyword: string; category: string; relevance: 'core' | 'supporting' }[]
  reason: string
  relevance: 'core' | 'supporting'

  // Live financial data (null when unavailable)
  price: number | null
  changePercent: number | null
  per: number | null
  pbr: number | null
  roe: number | null
  marketCap: number | null
  dividendYield: number | null
}

// POST /api/stock/screener2
// Body: { keywordIds: string[] }
export async function POST(request: NextRequest) {
  let body: { keywordIds?: string[] }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'リクエストが不正です' }, { status: 400 })
  }

  const keywordIds = body.keywordIds ?? []
  if (keywordIds.length === 0) {
    return NextResponse.json({ error: 'キーワードを1つ以上選択してください' }, { status: 400 })
  }

  // Gather companies from selected keywords, deduplicating by ticker.
  // For each ticker keep track of which keywords matched and the best relevance.
  const matchedKeywords = MARKET_KEYWORDS.filter(k => keywordIds.includes(k.id))

  const tickerMap = new Map<
    string,
    {
      company: KeywordCompany
      keywords: { id: string; keyword: string; category: string; relevance: 'core' | 'supporting' }[]
    }
  >()

  for (const kw of matchedKeywords) {
    for (const company of kw.companies) {
      const existing = tickerMap.get(company.ticker)
      const kwEntry = { id: kw.id, keyword: kw.keyword, category: kw.category, relevance: company.relevance }
      if (existing) {
        existing.keywords.push(kwEntry)
        // Upgrade relevance to 'core' if any keyword considers it core
        if (company.relevance === 'core') {
          existing.company = { ...existing.company, relevance: 'core' }
        }
      } else {
        tickerMap.set(company.ticker, { company, keywords: [kwEntry] })
      }
    }
  }

  if (tickerMap.size === 0) {
    return NextResponse.json({ results: [] })
  }

  const tickers = Array.from(tickerMap.keys())

  // Fetch live financial data in parallel (up to 60 concurrent)
  const financials = await Promise.all(
    tickers.map(async ticker => {
      try {
        const [quote, summary] = await Promise.all([
          yf.quote(ticker),
          yf
            .quoteSummary(ticker, {
              modules: ['summaryDetail', 'defaultKeyStatistics', 'financialData'],
            })
            .catch(() => null),
        ])

        return {
          ticker,
          price: (quote.regularMarketPrice as number | undefined) ?? null,
          changePercent: (quote.regularMarketChangePercent as number | undefined) ?? null,
          marketCap: (quote.marketCap as number | undefined) ?? null,
          per:
            (summary as { summaryDetail?: { trailingPE?: number } } | null)?.summaryDetail?.trailingPE ??
            (quote.trailingPE as number | undefined) ??
            null,
          pbr:
            (summary as { defaultKeyStatistics?: { priceToBook?: number } } | null)?.defaultKeyStatistics
              ?.priceToBook ?? null,
          roe:
            (summary as { financialData?: { returnOnEquity?: number } } | null)?.financialData?.returnOnEquity !=
            null
              ? (((summary as { financialData?: { returnOnEquity?: number } })?.financialData
                  ?.returnOnEquity as number) * 100)
              : null,
          dividendYield:
            (summary as { summaryDetail?: { dividendYield?: number } } | null)?.summaryDetail?.dividendYield !=
            null
              ? (((summary as { summaryDetail?: { dividendYield?: number } })?.summaryDetail
                  ?.dividendYield as number) * 100)
              : null,
        }
      } catch {
        return {
          ticker,
          price: null,
          changePercent: null,
          marketCap: null,
          per: null,
          pbr: null,
          roe: null,
          dividendYield: null,
        }
      }
    }),
  )

  const financialByTicker = new Map(financials.map(f => [f.ticker, f]))

  const results: Screener2Result[] = tickers.map(ticker => {
    const { company, keywords } = tickerMap.get(ticker)!
    const fin = financialByTicker.get(ticker)!
    return {
      ticker,
      name: company.name,
      keywords,
      reason: company.reason,
      relevance: company.relevance,
      price: fin.price,
      changePercent: fin.changePercent,
      per: fin.per,
      pbr: fin.pbr,
      roe: fin.roe,
      marketCap: fin.marketCap,
      dividendYield: fin.dividendYield,
    }
  })

  // Sort: core first, then by number of matching keywords desc, then by marketCap desc
  results.sort((a, b) => {
    if (a.relevance !== b.relevance) return a.relevance === 'core' ? -1 : 1
    if (b.keywords.length !== a.keywords.length) return b.keywords.length - a.keywords.length
    return (b.marketCap ?? 0) - (a.marketCap ?? 0)
  })

  return NextResponse.json({ results, keywordCount: matchedKeywords.length })
}
