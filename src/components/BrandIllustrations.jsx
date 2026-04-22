export function GbShieldMark({ className = '', accent = 'var(--gb-red)' }) {
  return (
    <svg viewBox="0 0 160 190" className={className} fill="none" aria-hidden="true">
      <path
        d="M80 8 138 28v58c0 40-24 73-58 96C46 159 22 126 22 86V28L80 8Z"
        fill="rgba(200,16,46,0.12)"
        stroke={accent}
        strokeWidth="8"
      />
      <path d="M80 28 118 41v43c0 27-15 50-38 68-23-18-38-41-38-68V41l38-13Z" fill="rgba(10,22,40,0.9)" />
      <path d="M56 61h48M56 83h48M56 105h48" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}

export function KangarooMark({ className = '' }) {
  return (
    <svg viewBox="0 0 240 160" className={className} fill="none" aria-hidden="true">
      <path
        d="M37 104c22-5 37-18 49-40 8-14 19-25 33-33l34-18 17 6-23 22 30 10 14 25-31 2-21 35h-26l6-17-26 8-14 29H60l13-26-19-3-17 16H16l21-16Z"
        fill="rgba(200,16,46,0.92)"
      />
      <path d="m164 25 18-12 20 6-20 16" fill="rgba(10,22,40,0.96)" />
    </svg>
  )
}

export function MapOutlineMark({ className = '' }) {
  return (
    <svg viewBox="0 0 240 180" className={className} fill="none" aria-hidden="true">
      <path
        d="m62 46 39-16 57 6 35 24-2 36-18 18 7 23-21 13-36-11-15 14-27-2-22-19-9-29-14-14 2-27 24-16Z"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <circle cx="182" cy="143" r="10" fill="currentColor" opacity="0.75" />
    </svg>
  )
}

export function AirplaneMark({ className = '' }) {
  return (
    <svg viewBox="0 0 220 160" className={className} fill="none" aria-hidden="true">
      <path
        d="m18 94 80-18 41-50 18 6-15 39 58 0 10 15-12 11-58 3 15 38-18 8-40-50-80-20Z"
        fill="rgba(10,22,40,0.85)"
      />
      <path d="M31 95h63" stroke="var(--gb-red)" strokeWidth="10" strokeLinecap="round" />
    </svg>
  )
}

export function BeltMark({ className = '' }) {
  return (
    <svg viewBox="0 0 240 120" className={className} fill="none" aria-hidden="true">
      <rect x="16" y="46" width="208" height="28" rx="14" fill="rgba(10,22,40,0.85)" />
      <rect x="101" y="40" width="38" height="40" rx="8" fill="var(--gb-red)" />
      <path d="m74 60 27-24M139 84l27-24" stroke="var(--gb-white)" strokeWidth="8" strokeLinecap="round" />
    </svg>
  )
}

export function CrestOutlineMark({ className = '' }) {
  return (
    <svg viewBox="0 0 240 140" className={className} fill="none" aria-hidden="true">
      <path
        d="M34 98c32-44 62-66 86-66s54 22 86 66"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d="M62 83h116" stroke="currentColor" strokeWidth="10" opacity="0.32" strokeLinecap="round" />
    </svg>
  )
}
