import type { CSSProperties } from 'react'
import {
  Archive, ArrowRight, ArrowUpRight, Bell, CalendarBlank, CaretDown, CaretRight, Check, Clock, CreditCard,
  DotsSixVertical, DotsThree, Envelope, File, Gear, Globe, Heart, House, Lightning, Lock, MagnifyingGlass,
  PaperPlaneTilt, Pause, Play, Plus, Scan, Smiley, Star, Trash, User, WifiHigh, X,
} from '@phosphor-icons/react/ssr'
import './Icon.css'

// Glyphs come from Phosphor, one family at six weights, so a row of icons
// shares one construction and a small mark can go solid without changing
// family. Two card-specific drawings (a chip, contactless arcs) stay
// hand-drawn because no set has them.
const GLYPHS = {
  check: Check, plus: Plus, close: X, 'chevron-right': CaretRight, 'chevron-down': CaretDown,
  search: MagnifyingGlass, globe: Globe, external: ArrowUpRight, clock: Clock, archive: Archive,
  trash: Trash, more: DotsThree, arrow: ArrowRight, file: File, user: User, bell: Bell,
  card: CreditCard, bolt: Lightning, lock: Lock, play: Play, pause: Pause, faceid: Smiley,
  wifi: WifiHigh, heart: Heart, star: Star, calendar: CalendarBlank, mail: Envelope,
  send: PaperPlaneTilt, home: House, gear: Gear, grip: DotsSixVertical,
} as const
const DRAWN = {
  chip: 'M3.5 2.5h9a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12V4a1.5 1.5 0 0 1 1.5-1.5zM2 6h4M2 10h4M10 6h4M10 10h4M6 2.5v11M10 2.5v11M6 8h4',
  contactless: 'M6.8 6.2a2.5 2.5 0 0 1 0 3.6M8.5 4.5a5 5 0 0 1 0 7M10.3 2.7a7.5 7.5 0 0 1 0 10.6',
} as const
type GlyphName = keyof typeof GLYPHS
export type IconName = GlyphName | keyof typeof DRAWN

// A weight per stroke: Phosphor's regular is drawn for 16px, light for larger
// marks, bold for small ones. `filled` takes the family's solid weight.
function weight(stroke: number, filled?: boolean) {
  if (filled) return 'fill' as const
  if (stroke <= 1.25) return 'light' as const
  if (stroke >= 1.9) return 'bold' as const
  return 'regular' as const
}

/**
 * A small icon in currentColor, one family at one weight, so every glyph in a
 * row matches. `filled` gives the family's solid weight, which reads better at
 * 14px and under and inside tinted tiles. These cover basics only: use the
 * product's own icon pack for the rest.
 */
export function Icon({ name, size = 16, stroke = 1.5, filled, className, style }: { name: IconName; size?: number; stroke?: number; filled?: boolean; className?: string; style?: CSSProperties }) {
  const cls = `ss-icon${className ? ` ${className}` : ''}`
  if (name in GLYPHS) {
    const Glyph = GLYPHS[name as GlyphName]
    return <Glyph size={size} weight={weight(stroke, filled)} className={cls} style={style} aria-hidden />
  }
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={cls} style={style} aria-hidden>
      <path d={DRAWN[name as keyof typeof DRAWN]} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
