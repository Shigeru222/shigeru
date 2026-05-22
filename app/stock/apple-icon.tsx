import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          background: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)',
          borderRadius: 40,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}
      >
        <div style={{ color: '#60a5fa', fontSize: 72, fontWeight: 'bold', lineHeight: 1 }}>株</div>
        <div style={{ color: '#94a3b8', fontSize: 20 }}>国策銘柄</div>
      </div>
    ),
    { ...size }
  )
}
