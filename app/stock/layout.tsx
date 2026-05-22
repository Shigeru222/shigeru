import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '国策銘柄 分析ツール',
  description: '骨太の方針に基づく国策銘柄の検索・スクリーニング・AI分析。東証上場銘柄の将来性を多角的に評価します。',
  icons: {
    icon: [
      { url: '/stock-icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/stock-apple-icon.png',
  },
  appleWebApp: {
    capable: true,
    title: '国策銘柄',
    statusBarStyle: 'black-translucent',
  },
}

export default function StockLayout({ children }: { children: React.ReactNode }) {
  return children
}
