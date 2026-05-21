'use client'

import { useReducedMotion } from 'framer-motion'

/**
 * BackgroundFx — futuristic animated background overlay.
 * Sits at z-index 45 with mix-blend-mode: multiply so it blends
 * subtly over all page sections without blocking clicks or obscuring text.
 * Automatically disabled when user prefers reduced motion.
 */
export default function BackgroundFx() {
  const prefersReduced = useReducedMotion()
  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden"
      style={{
        zIndex: 45,
        pointerEvents: 'none',
        mixBlendMode: 'multiply',
        opacity: 0.45,
      }}
    >
      {/* ── Primary dot grid: blue, 44px spacing, drifts diagonally ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(10,108,255,0.14) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          animation: 'bg-grid-drift 40s linear infinite',
        }}
      />

      {/* ── Secondary dot grid: violet, 88px spacing, drifts in reverse ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(124,58,237,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '88px 88px',
          backgroundPosition: '22px 22px',
          animation: 'bg-grid-drift 65s linear infinite reverse',
        }}
      />

      {/* ── Diagonal line grid: ultra-faint tech grid ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(10,108,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(10,108,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '88px 88px',
          animation: 'bg-grid-drift 80s linear infinite',
        }}
      />

      {/* ── Horizontal scan line: sweeps top→bottom every 14s ── */}
      <div
        className="absolute left-0 right-0"
        style={{
          height: '1px',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(10,108,255,0.5) 20%, rgba(124,58,237,0.7) 50%, rgba(10,108,255,0.5) 80%, transparent 100%)',
          boxShadow: '0 0 12px 2px rgba(10,108,255,0.25)',
          animation: 'scan-line 14s ease-in-out infinite',
        }}
      />

      {/* ── Floating geometric shapes ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.07 }}
      >
        {/* Top-right hexagon */}
        <polygon
          points="1200,60 1230,45 1260,60 1260,90 1230,105 1200,90"
          fill="none"
          stroke="rgba(10,108,255,0.8)"
          strokeWidth="1"
          style={{ animation: 'hex-float 18s ease-in-out infinite' }}
        />
        {/* Mid-left hexagon */}
        <polygon
          points="80,380 110,365 140,380 140,410 110,425 80,410"
          fill="none"
          stroke="rgba(124,58,237,0.8)"
          strokeWidth="1"
          style={{ animation: 'hex-float 24s ease-in-out infinite 3s' }}
        />
        {/* Bottom-right hexagon */}
        <polygon
          points="1050,680 1080,665 1110,680 1110,710 1080,725 1050,710"
          fill="none"
          stroke="rgba(0,196,140,0.8)"
          strokeWidth="1"
          style={{ animation: 'hex-float 20s ease-in-out infinite 6s' }}
        />

        {/* Corner brackets — top-left */}
        <path d="M 30 30 L 30 60 M 30 30 L 60 30" stroke="rgba(10,108,255,0.5)" strokeWidth="1.5" fill="none" />
        {/* Corner brackets — bottom-right */}
        <path
          d="M 1380 840 L 1380 810 M 1380 840 L 1350 840"
          stroke="rgba(124,58,237,0.5)"
          strokeWidth="1.5"
          fill="none"
          style={{ animation: 'hex-float 22s ease-in-out infinite 2s' }}
        />

        {/* Small circuit nodes */}
        <circle cx="400" cy="200" r="3" fill="none" stroke="rgba(10,108,255,0.4)" strokeWidth="1" style={{ animation: 'node-pulse 5s ease-in-out infinite' }} />
        <circle cx="900" cy="500" r="3" fill="none" stroke="rgba(124,58,237,0.4)" strokeWidth="1" style={{ animation: 'node-pulse 7s ease-in-out infinite 1s' }} />
        <circle cx="200" cy="650" r="3" fill="none" stroke="rgba(0,196,140,0.4)" strokeWidth="1" style={{ animation: 'node-pulse 6s ease-in-out infinite 2s' }} />
        <circle cx="1100" cy="250" r="3" fill="none" stroke="rgba(10,108,255,0.4)" strokeWidth="1" style={{ animation: 'node-pulse 8s ease-in-out infinite 3s' }} />

        {/* Connecting circuit lines */}
        <line x1="400" y1="200" x2="450" y2="200" stroke="rgba(10,108,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="450" y1="200" x2="450" y2="240" stroke="rgba(10,108,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="900" y1="500" x2="950" y2="500" stroke="rgba(124,58,237,0.2)" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
    </div>
  )
}
