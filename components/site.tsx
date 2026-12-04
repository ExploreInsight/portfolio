import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { profile } from "../content";

// One icon family for the whole site. Phosphor's SSR entry keeps these usable
// from server components, where the context-based default entry is not.
const ARROWS = { up: ArrowUpRight, right: ArrowRight, down: ArrowDown, left: ArrowLeft } as const;

type Direction = keyof typeof ARROWS;

// "up" is the diagonal arrow for links that leave the site; "right" is for
// links that stay in it.
export function Arrow({ direction = "up", size = 14 }: { direction?: Direction; size?: number }) {
  const Glyph = ARROWS[direction];
  return (
    <span className={`arrow arrow--${direction}`} aria-hidden="true">
      <Glyph size={size} weight="bold" />
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Chirag Chandel home">
          <span className="brand-mark" aria-hidden="true">cc<span>.</span></span>
          <span className="brand-name">Chirag Chandel</span>
        </Link>
        <nav aria-label="Main navigation" className="nav">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link className="nav-resume" href="/resume">Résumé <Arrow /></Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© 2026 {profile.name}</span>
        <div>
          <a href={profile.github}>GitHub <Arrow /></a>
          <a href={profile.linkedin}>LinkedIn <Arrow /></a>
        </div>
      </div>
    </footer>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
