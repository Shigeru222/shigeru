import yf from '@/lib/stock/yahoo-finance'
import { NextRequest, NextResponse } from 'next/server'
import { createDynamicCandidateStock } from '@/lib/stock/industry-theme-map'
import { calculateBaseScore, calculateFinancialScore } from '@/lib/stock/scoring'

// GET /api/stock/screener/search?q=エクサウィザーズ  or  ?q=4259  or  ?q=4259.T
export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get('q') ?? '').trim()
  if (query.length < 1) {
    return NextResponse.json({ error: '検索キーワードを入力してください' }, { status: 400 })
  }

  try {
    let tickers: string[] = []

    if (/^\d{4}(\.T)?$/i.test(query)) {
      // 4-digit code with or without .T suffix → direct lookup
      const code = query.replace(/\.T$/i, '')
      tickers = [`${code}.T`]
    } else {
      // Text search — Yahoo Finance search works best with English/romaji.
      // Try the query as-is first; if it returns nothing, also try with
      // a stripped version (remove common Japanese suffixes).
      const trySearch = async (q: string) => {
        const res = await yf.search(q, { quotesCount: 15, newsCount: 0 })
        const quotes = (res as { quotes?: { symbol?: string; quoteType?: string }[] }).quotes ?? []
        return quotes
          .filter(q => q.symbol?.endsWith('.T') && q.quoteType === 'EQUITY')
          .slice(0, 8)
          .map(q => q.symbol as string)
      }

      tickers = await trySearch(query)

      // If no results and query contains Japanese, try stripping 株式会社/HD/ホールディングス etc.
      if (tickers.length === 0 && /[　-鿿]/.test(query)) {
        const simplified = query
          .replace(/株式会社|ホールディングス|ホールディング|グループ|HD|Inc\.|Inc|Corp\./gi, '')
          .trim()
        if (simplified && simplified !== query) {
          tickers = await trySearch(simplified)
        }
      }
    }

    if (tickers.length === 0) {
      return NextResponse.json({
        results: [],
        message: '東証上場銘柄が見つかりませんでした。証券コード（例: 4259）で検索するか、英語名をお試しください。',
      })
    }

    const results = (
      await Promise.all(
        tickers.map(async ticker => {
          try {
            const [quote, summary] = await Promise.all([
              yf.quote(ticker),
              yf
                .quoteSummary(ticker, {
                  modules: ['summaryProfile', 'summaryDetail', 'defaultKeyStatistics', 'financialData'],
                })
                .catch(() => null),
            ])

            const profile = (summary as { summaryProfile?: { sector?: string; industry?: string } } | null)
              ?.summaryProfile
            const sector = profile?.sector ?? null
            const industry = profile?.industry ?? null
            const name = (quote.shortName ?? quote.longName ?? ticker) as string
            const marketCap = (quote.marketCap as number | undefined) ?? null

            const candidateStock = createDynamicCandidateStock(ticker, name, sector, industry, marketCap)
            let score = calculateBaseScore(candidateStock)

            const fin = {
              price: (quote.regularMarketPrice as number | undefined) ?? undefined,
              changePercent: (quote.regularMarketChangePercent as number | undefined) ?? undefined,
              per:
                (summary as { summaryDetail?: { trailingPE?: number } } | null)?.summaryDetail?.trailingPE ??
                (quote.trailingPE as number | undefined) ??
                undefined,
              pbr:
                (summary as { defaultKeyStatistics?: { priceToBook?: number } } | null)?.defaultKeyStatistics
                  ?.priceToBook ?? undefined,
              roe:
                (summary as { financialData?: { returnOnEquity?: number } } | null)?.financialData
                  ?.returnOnEquity != null
                  ? ((summary as { financialData?: { returnOnEquity?: number } })?.financialData
                      ?.returnOnEquity as number) * 100
                  : undefined,
              marketCap: marketCap ?? undefined,
              dividendYield:
                (summary as { summaryDetail?: { dividendYield?: number } } | null)?.summaryDetail
                  ?.dividendYield != null
                  ? ((summary as { summaryDetail?: { dividendYield?: number } })?.summaryDetail
                      ?.dividendYield as number) * 100
                  : undefined,
            }
            score = calculateFinancialScore(score, fin)

            return score
          } catch {
            return null
          }
        }),
      )
    ).filter(Boolean)

    return NextResponse.json({ results })
  } catch {
    return NextResponse.json({ error: '検索中にエラーが発生しました' }, { status: 500 })
  }
}
