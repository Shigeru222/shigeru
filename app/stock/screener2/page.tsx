'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft, Search, Loader2, ChevronRight, X, Tag, TrendingUp, Zap,
} from 'lucide-react'
import { MARKET_KEYWORDS, KEYWORD_CATEGORIES, KeywordCategory } from '@/lib/stock/market-keywords'
import { Screener2Result } from '@/app/api/stock/screener2/route'

// ── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number | null, digits = 1): string {
  if (n == null || isNaN(n)) return '—'
  return n.toLocaleString('ja-JP', { maximumFractionDigits: digits })
}
function fmtBig(n: number | null): string {
  if (n == null) return '—'
  if (n >= 1e12) return `${(n / 1e12).toFixed(1)}兆`
  if (n >= 1e8) return `${(n / 1e8).toFixed(0)}億`
  return `${(n / 1e4).toFixed(0)}万`
}

const CATEGORY_COLOR: Record<KeywordCategory, { bg: string; border: string; text: string; chip: string; chipSelected: string }> = {
  'AI・デジタル':         { bg: 'from-blue-900/20 to-blue-800/10',    border: 'border-blue-500/30',   text: 'text-blue-300',   chip: 'bg-blue-500/10 border-blue-500/25 text-blue-300 hover:bg-blue-500/25',    chipSelected: 'bg-blue-500/40 border-blue-400 text-blue-100 shadow-[0_0_8px_rgba(59,130,246,0.4)]' },
  'エネルギー・GX':       { bg: 'from-green-900/20 to-green-800/10',   border: 'border-green-500/30',  text: 'text-green-300',  chip: 'bg-green-500/10 border-green-500/25 text-green-300 hover:bg-green-500/25',   chipSelected: 'bg-green-500/40 border-green-400 text-green-100 shadow-[0_0_8px_rgba(34,197,94,0.4)]' },
  '産業・製造・防衛':     { bg: 'from-orange-900/20 to-orange-800/10', border: 'border-orange-500/30', text: 'text-orange-300', chip: 'bg-orange-500/10 border-orange-500/25 text-orange-300 hover:bg-orange-500/25', chipSelected: 'bg-orange-500/40 border-orange-400 text-orange-100 shadow-[0_0_8px_rgba(249,115,22,0.4)]' },
  '医療・バイオ':         { bg: 'from-cyan-900/20 to-cyan-800/10',     border: 'border-cyan-500/30',   text: 'text-cyan-300',   chip: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/25',    chipSelected: 'bg-cyan-500/40 border-cyan-400 text-cyan-100 shadow-[0_0_8px_rgba(6,182,212,0.4)]' },
  '社会・生活':           { bg: 'from-purple-900/20 to-purple-800/10', border: 'border-purple-500/30', text: 'text-purple-300', chip: 'bg-purple-500/10 border-purple-500/25 text-purple-300 hover:bg-purple-500/25', chipSelected: 'bg-purple-500/40 border-purple-400 text-purple-100 shadow-[0_0_8px_rgba(168,85,247,0.4)]' },
  '農業・食・海洋':       { bg: 'from-lime-900/20 to-lime-800/10',     border: 'border-lime-500/30',   text: 'text-lime-300',   chip: 'bg-lime-500/10 border-lime-500/25 text-lime-300 hover:bg-lime-500/25',    chipSelected: 'bg-lime-500/40 border-lime-400 text-lime-100 shadow-[0_0_8px_rgba(132,204,22,0.4)]' },
  'インフラ・建設・物流': { bg: 'from-amber-900/20 to-amber-800/10',   border: 'border-amber-500/30',  text: 'text-amber-300',  chip: 'bg-amber-500/10 border-amber-500/25 text-amber-300 hover:bg-amber-500/25',  chipSelected: 'bg-amber-500/40 border-amber-400 text-amber-100 shadow-[0_0_8px_rgba(245,158,11,0.4)]' },
  '金融・経済安全保障':   { bg: 'from-yellow-900/20 to-yellow-800/10', border: 'border-yellow-500/30', text: 'text-yellow-300', chip: 'bg-yellow-500/10 border-yellow-500/25 text-yellow-300 hover:bg-yellow-500/25', chipSelected: 'bg-yellow-500/40 border-yellow-400 text-yellow-100 shadow-[0_0_8px_rgba(234,179,8,0.4)]' },
  '環境・循環・素材':     { bg: 'from-teal-900/20 to-teal-800/10',     border: 'border-teal-500/30',   text: 'text-teal-300',   chip: 'bg-teal-500/10 border-teal-500/25 text-teal-300 hover:bg-teal-500/25',    chipSelected: 'bg-teal-500/40 border-teal-400 text-teal-100 shadow-[0_0_8px_rgba(20,184,166,0.4)]' },
}

const CATEGORY_ICON: Record<KeywordCategory, string> = {
  'AI・デジタル':         '🤖',
  'エネルギー・GX':       '⚡',
  '産業・製造・防衛':     '🏭',
  '医療・バイオ':         '🏥',
  '社会・生活':           '🏙️',
  '農業・食・海洋':       '🌾',
  'インフラ・建設・物流': '🏗️',
  '金融・経済安全保障':   '🛡️',
  '環境・循環・素材':     '♻️',
}

// ── ResultCard ───────────────────────────────────────────────────────────────

function ResultCard({ result, onNavigate }: { result: Screener2Result; onNavigate: (t: string) => void }) {
  const changePos = (result.changePercent ?? 0) >= 0

  return (
    <button
      onClick={() => onNavigate(result.ticker)}
      className="glass rounded-xl p-4 text-left card-hover border border-white/5 hover:border-white/15 w-full transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-blue-400 font-mono text-xs font-bold">{result.ticker}</span>
            {result.relevance === 'core' ? (
              <span className="text-xs px-1.5 py-0.5 rounded-full border bg-emerald-500/15 border-emerald-500/30 text-emerald-300">
                コア銘柄
              </span>
            ) : (
              <span className="text-xs px-1.5 py-0.5 rounded-full border bg-slate-500/15 border-slate-500/30 text-slate-400">
                関連銘柄
              </span>
            )}
            {result.keywords.length >= 2 && (
              <span className="text-xs px-1.5 py-0.5 rounded-full border bg-yellow-500/10 border-yellow-500/25 text-yellow-400">
                {result.keywords.length}キーワード
              </span>
            )}
          </div>
          <div className="text-white font-bold text-sm leading-tight truncate">{result.name}</div>
          <p className="text-slate-400 text-xs mt-0.5 leading-snug line-clamp-2">{result.reason}</p>
        </div>
        <div className="text-right shrink-0">
          {result.price != null ? (
            <>
              <div className="text-white font-bold text-base">¥{fmt(result.price, 0)}</div>
              <div className={`text-xs font-semibold ${changePos ? 'text-emerald-400' : 'text-red-400'}`}>
                {changePos ? '+' : ''}{fmt(result.changePercent)}%
              </div>
            </>
          ) : (
            <div className="text-slate-500 text-xs">価格なし</div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-1 mb-3">
        {result.keywords.slice(0, 3).map(kw => {
          const cat = MARKET_KEYWORDS.find(m => m.id === kw.id)?.category
          const col = cat ? CATEGORY_COLOR[cat] : null
          return (
            <span key={kw.id} className={`text-xs px-1.5 py-0.5 rounded border ${col?.chip ?? 'bg-white/5 border-white/10 text-slate-400'}`}>
              {kw.keyword}
            </span>
          )
        })}
        {result.keywords.length > 3 && (
          <span className="text-xs px-1.5 py-0.5 rounded border bg-white/5 border-white/10 text-slate-500">
            +{result.keywords.length - 3}
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        {[
          { label: 'PER', value: result.per != null && result.per > 0 ? `${fmt(result.per)}倍` : '—' },
          { label: 'PBR', value: result.pbr != null ? `${fmt(result.pbr)}倍` : '—' },
          { label: 'ROE', value: result.roe != null ? `${fmt(result.roe)}%` : '—' },
          { label: '時価総額', value: fmtBig(result.marketCap) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded bg-white/5 py-1 px-1">
            <div className="text-slate-500 text-[10px]">{label}</div>
            <div className="text-white font-semibold text-xs">{value}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-end mt-2 text-slate-500 text-xs gap-1">
        詳細 <ChevronRight size={12} />
      </div>
    </button>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Screener2Page() {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState<KeywordCategory>('AI・デジタル')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [results, setResults] = useState<Screener2Result[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searched, setSearched] = useState(false)

  // Result filters
  const [coreOnly, setCoreOnly] = useState(false)
  const [maxMarketCap, setMaxMarketCap] = useState<number | null>(null)

  const toggleKeyword = useCallback((id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const clearAll = useCallback(() => {
    setSelectedIds(new Set())
    setResults([])
    setSearched(false)
    setError(null)
  }, [])

  const handleSearch = useCallback(async () => {
    if (selectedIds.size === 0) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/stock/screener2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywordIds: Array.from(selectedIds) }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? '検索に失敗しました')
        setResults([])
      } else {
        setResults(data.results ?? [])
        setSearched(true)
      }
    } catch {
      setError('ネットワークエラーが発生しました')
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [selectedIds])

  const keywordsInCategory = MARKET_KEYWORDS.filter(k => k.category === activeCategory)
  const catColor = CATEGORY_COLOR[activeCategory]
  const selectedInCategory = keywordsInCategory.filter(k => selectedIds.has(k.id)).length

  const filteredResults = results.filter(r => {
    if (coreOnly && r.relevance !== 'core') return false
    if (maxMarketCap !== null && r.marketCap !== null && r.marketCap > maxMarketCap) return false
    return true
  })

  const CAP_OPTIONS: { label: string; value: number | null }[] = [
    { label: '制限なし', value: null },
    { label: '〜1兆円', value: 1e12 },
    { label: '〜3000億', value: 3e11 },
    { label: '〜1000億', value: 1e11 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Top bar */}
      <div className="sticky top-0 z-20 glass border-b border-white/8">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => router.push('/stock/screener')}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors text-slate-400 hover:text-white"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex-1">
            <h1 className="text-base font-bold text-white">事業キーワード検索</h1>
            <p className="text-xs text-slate-500">キーワードを選んで関連国策銘柄を探す</p>
          </div>
          <button
            onClick={() => router.push('/stock/screener')}
            className="text-xs text-slate-400 hover:text-white border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-lg transition-colors hidden sm:flex items-center gap-1.5"
          >
            <TrendingUp size={13} />
            政策テーマ別スクリーナー
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* ── Left panel ────────────────────────────────────────────────── */}
        <div className="lg:w-[380px] shrink-0 flex flex-col gap-4">

          {/* Category tabs */}
          <div className="glass rounded-2xl p-4 border border-white/8">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={14} className="text-slate-400" />
              <span className="text-sm font-semibold text-white">カテゴリ</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {KEYWORD_CATEGORIES.map(cat => {
                const col = CATEGORY_COLOR[cat]
                const isActive = cat === activeCategory
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition-all ${
                      isActive ? col.chipSelected : col.chip
                    }`}
                  >
                    {CATEGORY_ICON[cat]} {cat}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Keyword chips */}
          <div className={`glass rounded-2xl p-4 border ${catColor.border} bg-gradient-to-br ${catColor.bg}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-sm font-semibold ${catColor.text}`}>
                {CATEGORY_ICON[activeCategory]} {activeCategory}
              </span>
              {selectedInCategory > 0 && (
                <span className="text-xs text-slate-400">{selectedInCategory}件選択中</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {keywordsInCategory.map(kw => {
                const isSelected = selectedIds.has(kw.id)
                return (
                  <button
                    key={kw.id}
                    onClick={() => toggleKeyword(kw.id)}
                    title={kw.description}
                    className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all text-left ${
                      isSelected ? catColor.chipSelected : catColor.chip
                    }`}
                  >
                    {isSelected && <span className="mr-1">✓</span>}
                    {kw.keyword}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Selection summary + search */}
          <div className="glass rounded-2xl p-4 border border-white/8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">選択中のキーワード</span>
              {selectedIds.size > 0 && (
                <button onClick={clearAll} className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1">
                  <X size={12} /> クリア
                </button>
              )}
            </div>

            {selectedIds.size === 0 ? (
              <p className="text-xs text-slate-500 text-center py-3">上のキーワードを選択してください</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {Array.from(selectedIds).map(id => {
                  const kw = MARKET_KEYWORDS.find(k => k.id === id)
                  if (!kw) return null
                  const col = CATEGORY_COLOR[kw.category]
                  return (
                    <button
                      key={id}
                      onClick={() => toggleKeyword(id)}
                      className={`text-xs px-2.5 py-1 rounded-full border flex items-center gap-1 ${col.chipSelected}`}
                    >
                      {kw.keyword}
                      <X size={10} />
                    </button>
                  )
                })}
              </div>
            )}

            <button
              onClick={handleSearch}
              disabled={selectedIds.size === 0 || loading}
              className={`w-full py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                selectedIds.size === 0 || loading
                  ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_16px_rgba(59,130,246,0.3)]'
              }`}
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
              {loading ? '検索中...' : `${selectedIds.size}件のキーワードで検索`}
            </button>
          </div>

          <div className="glass rounded-2xl p-4 border border-white/5 text-xs text-slate-500 space-y-1.5">
            <p className="text-slate-400 font-semibold">このスクリーナーについて</p>
            <p>事業キーワードを選択すると、その分野に関連する国策銘柄を表示します。複数キーワードの選択はOR検索です。</p>
            <p className="text-slate-600">財務データはYahoo Financeからリアルタイム取得。</p>
          </div>
        </div>

        {/* ── Right panel ──────────────────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          {!searched && !loading && !error && (
            <div className="flex flex-col items-center justify-center h-64 text-center gap-3">
              <div className="text-5xl">🔍</div>
              <p className="text-slate-400 text-sm">キーワードを選択して検索してください</p>
              <p className="text-slate-600 text-xs">例: 生成AI・AIソリューション、洋上風力発電、メタネーション</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <Loader2 size={32} className="animate-spin text-blue-400" />
              <p className="text-slate-400 text-sm">Yahoo Financeから財務データを取得中...</p>
            </div>
          )}

          {error && (
            <div className="glass rounded-2xl p-6 border border-red-500/30 bg-red-900/10 text-center">
              <p className="text-red-400 font-semibold mb-1">エラー</p>
              <p className="text-slate-400 text-sm">{error}</p>
            </div>
          )}

          {searched && !loading && !error && (
            <>
              {/* Filter bar */}
              <div className="glass rounded-2xl p-4 border border-white/8 mb-4 space-y-3">
                <button
                  onClick={() => { setCoreOnly(true); setMaxMarketCap(3e11) }}
                  className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl border text-sm font-semibold transition-all ${
                    coreOnly && maxMarketCap === 3e11
                      ? 'bg-yellow-500/25 border-yellow-400 text-yellow-200 shadow-[0_0_12px_rgba(234,179,8,0.3)]'
                      : 'bg-yellow-500/8 border-yellow-500/25 text-yellow-400 hover:bg-yellow-500/15'
                  }`}
                >
                  <Zap size={15} />
                  穴株モード（コア銘柄 ＋ 時価総額〜3000億）
                </button>

                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCoreOnly(v => !v)}
                      className={`w-10 h-5 rounded-full border transition-all relative ${
                        coreOnly ? 'bg-emerald-500 border-emerald-400' : 'bg-white/10 border-white/20'
                      }`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${coreOnly ? 'left-5' : 'left-0.5'}`} />
                    </button>
                    <span className="text-xs text-slate-300">
                      コア銘柄のみ
                      <span className="text-slate-500 ml-1">（専業・主力事業）</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-slate-500">時価総額</span>
                    {CAP_OPTIONS.map(opt => (
                      <button
                        key={String(opt.value)}
                        onClick={() => setMaxMarketCap(opt.value)}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                          maxMarketCap === opt.value
                            ? 'bg-blue-500/30 border-blue-400 text-blue-200'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-white font-bold text-lg">
                    {filteredResults.length === 0 ? '条件に合う銘柄なし' : `${filteredResults.length}銘柄`}
                    {filteredResults.length !== results.length && (
                      <span className="text-slate-500 text-sm font-normal ml-2">（全{results.length}件から絞り込み）</span>
                    )}
                  </h2>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {filteredResults.filter(r => r.relevance === 'core').length}コア ·{' '}
                    {filteredResults.filter(r => r.relevance === 'supporting').length}関連
                    · コア → 複数キーワード → 時価総額順
                  </p>
                </div>
                <button
                  onClick={handleSearch}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 border border-white/10 hover:border-white/20 px-2.5 py-1.5 rounded-lg transition-colors"
                >
                  <Search size={12} /> 再検索
                </button>
              </div>

              {filteredResults.length === 0 ? (
                <div className="glass rounded-2xl p-8 border border-white/5 text-center text-slate-500 text-sm">
                  {results.length === 0
                    ? '選択したキーワードに一致する銘柄が登録されていません'
                    : 'フィルター条件に合う銘柄がありません。条件を緩めてください。'}
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                  {filteredResults.map(r => (
                    <ResultCard
                      key={r.ticker}
                      result={r}
                      onNavigate={ticker => router.push(`/stock/${ticker}`)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
