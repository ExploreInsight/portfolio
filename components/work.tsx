"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { Avatar, Collapse, Count, Icon, Stage, Window } from "../kit";
import type { Act, LookTokens } from "../kit";
import { projects } from "../content";
import { Arrow } from "./site";
import "./work.css";

// One picture made of five tiles. Each of the four apps is drawn in its own
// look (the palette, type and layout of the real product), so the grid reads
// as the projects themselves and not as one template wearing four colours.
// Each tile is its own Stage sized to its slot and plays one beat, once, as
// the grid scrolls in.
//
//   Tile          Span   The one thing                          Moves
//   Chit Chat     2 × 1  a reply lands in the conversation       the reply drops in
//   supperFast    1 × 1  the size chip re-prices the tag         L selects, price rolls
//   Media Sphere  1 × 1  a post takes a like                     heart fills, count rolls
//   be2gether     1 × 1  a new post arrives at the top           the feed makes room
//   More          1 × 1  the other four projects, as a list      still

const STEP = 120;
const LEAD = 450;

type Beat = { on: boolean };
const before: Beat = { on: false };
const after: Beat = { on: true };
const beat = (i: number) => async (a: Act<Beat>) => {
  await a.wait(LEAD + i * STEP);
  await a.set({ on: true });
};

const SANS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';

// Each product's own surface, mapped onto the kit's tokens.
const DARK_BLUE: LookTokens = {
  "--ss-canvas": "#0b1120",
  "--ss-surface": "#0f172a",
  "--ss-chrome": "#111a2e",
  "--ss-well": "#0b1120",
  "--ss-raised": "#1e293b",
  "--ss-line": "#1e293b",
  "--ss-line-faint": "#172033",
  "--ss-text-strong": "#f1f5f9",
  "--ss-text": "#94a3b8",
  "--ss-text-faint": "#64748b",
  "--ss-icon": "#94a3b8",
  "--ss-icon-faint": "#475569",
  "--ss-accent": "#3b82f6",
  "--ss-accent-2": "#2563eb",
  "--ss-accent-soft": "rgba(59, 130, 246, 0.18)",
  "--ss-accent-text": "#93c5fd",
  "--ss-font": SANS,
  "--ss-radius-window": "12px",
  "--ss-shadow-window": "0 0 0 1px rgba(148, 163, 184, 0.14), 0 30px 60px -20px rgba(0, 0, 0, 0.7)",
};

const ORANGE: LookTokens = {
  "--ss-canvas": "#ff4d00",
  "--ss-surface": "#f6f0e1",
  "--ss-text-strong": "#0b0b0b",
  "--ss-text": "#0b0b0b",
  "--ss-font": "'Helvetica Neue', Helvetica, Arial, sans-serif",
};

const MOCHA: LookTokens = {
  "--ss-canvas": "#2b1d16",
  "--ss-surface": "#3a291f",
  "--ss-raised": "#46321f",
  "--ss-line": "#52392b",
  "--ss-text-strong": "#f6ece4",
  "--ss-text": "#d9c3b3",
  "--ss-text-faint": "#a68a76",
  "--ss-icon": "#d9c3b3",
  "--ss-accent": "#d89a6a",
  "--ss-accent-text": "#f0c7a1",
  "--ss-font": SANS,
};

const BLUSH: LookTokens = {
  "--ss-canvas": "#fdf0f5",
  "--ss-surface": "#ffffff",
  "--ss-raised": "#ffffff",
  "--ss-line": "#f1d3e0",
  "--ss-text-strong": "#2a1220",
  "--ss-text": "#5e4655",
  "--ss-text-faint": "#9b8190",
  "--ss-icon": "#5e4655",
  "--ss-accent": "#b8326b",
  "--ss-accent-text": "#b8326b",
  "--ss-accent-soft": "rgba(184, 50, 107, 0.1)",
  "--ss-font": SANS,
};

const bySlug = (slug: string) => projects.find((project) => project.slug === slug)!;

// The slot decides the stage's design size, so a stage is always 1:1 and
// never letterboxed inside its crop.
function useSlot() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 360, h: 340 });
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const w = Math.max(1, Math.round(node.clientWidth));
      const h = Math.max(1, Math.round(node.clientHeight));
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

type Size = { w: number; h: number };

function Tile({
  slug,
  tone,
  index,
  tokens,
  area,
  children,
}: {
  slug: string;
  tone: string;
  index: number;
  tokens: LookTokens;
  area: string;
  children: (state: Beat, size: Size) => React.ReactNode;
}) {
  const project = bySlug(slug);
  const [ref, size] = useSlot();
  return (
    <article className="work-tile" data-tone={tone} style={{ gridArea: area }}>
      <div ref={ref} className="work-picture">
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(index)}
          tokens={tokens}
          className="work-stage"
        >
          {(state) => children(state, size)}
        </Stage>
      </div>
      <div className="work-caption">
        <p className="work-label">{project.category}</p>
        <h3 className="work-name">
          <Link href={`/projects/${project.slug}`}>
            {project.name}
            <Arrow direction="right" />
          </Link>
        </h3>
        <p className="work-summary">{project.summary}</p>
        {project.liveUrl && (
          <a className="work-live" href={project.liveUrl}>
            Live app <Arrow />
          </a>
        )}
      </div>
    </article>
  );
}

/* ---------------- Chit Chat ---------------- */

function Chat({ on, wide }: { on: boolean; wide: boolean }) {
  const sidebar = (
    <div className="cc-side">
      <div className="cc-side-head">
        <strong>Contacts</strong>
        <span>5 online</span>
      </div>
      <div className="cc-search">
        <Icon name="search" size={12} /> Search contacts...
      </div>
      <div className="cc-contact" data-on="">
        <Avatar name="Emma Watson" size={26} tone="accent" />
        <span>
          <b>Emma Watson</b>
          <i>Sent an attachment...</i>
        </span>
      </div>
      <div className="cc-contact">
        <Avatar name="Johnathan Doe" size={26} />
        <span>
          <b>Johnathan Doe</b>
          <i>Hey bro, check the new theme!</i>
        </span>
      </div>
      <div className="cc-contact">
        <Avatar name="Sarah Jenkins" size={26} />
        <span>
          <b>Sarah Jenkins</b>
          <i>Offline</i>
        </span>
      </div>
    </div>
  );
  return (
    <Window
      url="chit-chat-tgog.onrender.com"
      className="cc-window"
      sidebar={wide ? sidebar : undefined}
      sidebarWidth={210}
    >
      <div className="cc-chat">
        <div className="cc-head">
          <Avatar name="Emma Watson" size={26} tone="accent" />
          <span>
            <b>Emma Watson</b>
            <i>Active now</i>
          </span>
        </div>
        <div className="cc-thread">
          <p className="cc-msg" data-from="me">Pushed the new themes this morning.</p>
          <p className="cc-msg" data-from="them">Hey Chirag! Did you update the chat?</p>
          <p className="cc-msg" data-from="me">Yes! Full responsive revamp with 30+ themes.</p>
          <Collapse open={on} reveal="drop" from="below" className="cc-drop">
            <p className="cc-msg" data-from="them">Wow, show me the dark one!</p>
          </Collapse>
        </div>
      </div>
    </Window>
  );
}

/* ---------------- supperFastShop ---------------- */

const SIZES = ["S", "M", "L", "XL"];

function Shop({ on, size }: { on: boolean; size: Size }) {
  return (
    <div className="sf">
      <p className="sf-ticker" aria-hidden>
        ★ SUPERFASTSHOP // THE HANG TAG STREETWEAR SYSTEM // ★ SUPERFASTSHOP //
      </p>
      <div className="sf-tag" style={{ width: Math.min(size.w - 56, 320) }}>
        <span className="sf-hole" aria-hidden />
        <span className="sf-badge">STREETWEAR + ACCS</span>
        <h4 className="sf-title">OVERSIZED<br />TEE</h4>
        <div className="sf-sizes">
          {SIZES.map((label) => (
            <span key={label} className="sf-size" data-on={on && label === "L" ? "" : undefined} data-off={!on && label === "M" ? "" : undefined}>
              {label}
            </span>
          ))}
        </div>
        <div className="sf-foot">
          <Count className="sf-price" value={on ? 62 : 58} format={(n) => `$${n}`} />
          <span className="sf-add">ADD TO BAG</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Media Sphere ---------------- */

function Feed({ on }: { on: boolean }) {
  return (
    <div className="ms">
      <div className="ms-tabs">
        <span data-on="">For you</span>
        <span>Following</span>
        <span>Saved</span>
        <span className="ms-search">
          <Icon name="search" size={12} /> Search
        </span>
      </div>
      <div className="ms-compose">
        <Avatar name="Aman Mehta" size={28} />
        <span>What&rsquo;s on your mind?</span>
        <b>Post</b>
      </div>
      <div className="ms-post">
        <div className="ms-post-head">
          <Avatar name="Mira Rao" size={28} />
          <span>
            <b>Mira Rao</b>
            <i>@mirarao</i>
          </span>
          <em>3h</em>
        </div>
        <p>Testing a warmer palette for my next project. I love how the colors change the feel of the whole page.</p>
        <div className="ms-actions">
          <span className="ms-like" data-on={on || undefined}>
            <Icon name="heart" size={15} filled={on} />
            <Count value={on ? 4 : 3} duration={520} />
          </span>
          <span>
            <Icon name="send" size={14} /> 1
          </span>
        </div>
      </div>
      <div className="ms-post">
        <div className="ms-post-head">
          <Avatar name="Kabir Shah" size={28} />
          <span>
            <b>Kabir Shah</b>
            <i>@kabir</i>
          </span>
          <em>5h</em>
        </div>
        <p>Saved this thread for later. Signed-out links bring you straight back to the post.</p>
      </div>
    </div>
  );
}

/* ---------------- be2gether ---------------- */

function Social({ on }: { on: boolean }) {
  return (
    <div className="bt">
      <h4>Good afternoon, You</h4>
      <p className="bt-sub">Here is what your friends are up to.</p>
      <div className="bt-seg">
        <span data-on="">Friends</span>
        <span>Everyone</span>
      </div>
      <Collapse open={on} reveal="drop" from="above" className="bt-drop">
        <div className="bt-post bt-post--new">
          <Avatar name="Dev Patel" size={30} />
          <div>
            <b>Dev Patel <i>@devp</i></b>
            <p>Just landed in Manali. The roads are open!</p>
          </div>
        </div>
      </Collapse>
      <div className="bt-post">
        <Avatar name="Maya Rao" size={30} />
        <div>
          <b>Maya Rao <i>@demo_maya</i></b>
          <p>Rain on the tram, window seat, nothing to do. Best part of the day. <u>#nightwalk</u></p>
        </div>
      </div>
      <div className="bt-post">
        <Avatar name="Nikhil Sen" size={30} />
        <div>
          <b>Nikhil Sen <i>@nik</i></b>
          <p>Finally fixed the follow count. Notifications next.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- More projects ---------------- */

const SHOWN = new Set(["chit-chat", "supperfastshop", "media-sphere", "be2gether"]);

function Index() {
  const rest = projects.filter((project) => !SHOWN.has(project.slug));
  return (
    <div className="work-index" style={{ gridArea: "more" }}>
      <h3>More projects</h3>
      <ul>
        {rest.map((project) => (
          <li key={project.slug}>
            <p className="work-index-head">
              <Link href={`/projects/${project.slug}`}>
                {project.name}
                <Arrow direction="right" size={13} />
              </Link>
              <span>{project.category}</span>
            </p>
            <span className="work-index-summary">{project.summary}</span>
            {project.liveUrl && (
              <a className="work-index-live" href={project.liveUrl}>
                Live app <Arrow size={12} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Work() {
  return (
    <div className="work">
      <Tile slug="chit-chat" tone="chat" index={0} tokens={DARK_BLUE} area="chat">
        {(state, size) => <Chat on={state.on} wide={size.w >= 560} />}
      </Tile>
      <Tile slug="supperfastshop" tone="shop" index={1} tokens={ORANGE} area="shop">
        {(state, size) => <Shop on={state.on} size={size} />}
      </Tile>
      <Tile slug="media-sphere" tone="feed" index={2} tokens={MOCHA} area="feed">
        {(state) => <Feed on={state.on} />}
      </Tile>
      <Tile slug="be2gether" tone="social" index={3} tokens={BLUSH} area="social">
        {(state) => <Social on={state.on} />}
      </Tile>
      <Index />
      <p className="work-note">Product screens are illustrations drawn from each app. Names, posts and prices are sample data.</p>
    </div>
  );
}
