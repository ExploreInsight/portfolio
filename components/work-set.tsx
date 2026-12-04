"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { Avatar, Bar, Collapse, Count, Icon, Row, Stage, Text, Window } from "../kit";
import type { Act, LookTokens } from "../kit";
import { projects } from "../content";
import { Arrow } from "./site";
import "./work-set.css";

// One picture made of five tiles, not five demos side by side (references/bento.md).
// The tile list, written before any tile was built:
//
//   Tile      Span   Kind              The one thing                        Moves
//   Chat      2 × 1  Hero UI           a reply lands in the conversation    the reply drops in
//   Shop      1 × 1  UI                the size chip re-prices the bag      L selects, total rolls
//   Feed      1 × 1  UI                a post takes a like                  heart fills, count rolls
//   Snapper   1 × 1  Object            a window snaps to its neighbour      the window slides, guide shows
//   Audit     1 × 1  Component + pin   one flagged radius and its rule      marker and rule arrive
//
// One window in the whole grid (the hero's); the other four are a drawer, a
// column, a desktop and a fragment. Each picture is its own Stage sized to its
// slot, and each plays one beat, once, as the grid scrolls in.

const STEP = 110;
const LEAD = 420;

type Beat = { on: boolean };
const before: Beat = { on: false };
const after: Beat = { on: true };
const beat = (i: number) => async (a: Act<Beat>) => {
  await a.wait(LEAD + i * STEP);
  await a.set({ on: true });
};

// The site's own tokens, mapped onto the kit's, so a miniature reads as this
// page rather than as a generic mock.
const LOOK: LookTokens = {
  "--ss-canvas": "#eeece5",
  "--ss-surface": "#fffefa",
  "--ss-chrome": "#fffefa",
  "--ss-well": "#e6e3db",
  "--ss-raised": "#fffefa",
  "--ss-line": "#dedbe3",
  "--ss-line-faint": "#eae7ee",
  "--ss-text-strong": "#1b1923",
  "--ss-text": "#595663",
  "--ss-text-faint": "#8b8796",
  "--ss-icon": "#595663",
  "--ss-icon-faint": "#b4afbc",
  "--ss-accent": "#4737c9",
  "--ss-accent-2": "#4737c9",
  "--ss-accent-soft": "rgba(71, 55, 201, 0.10)",
  "--ss-accent-text": "#3a2da8",
  "--ss-font": '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
  "--ss-mono": 'ui-monospace, "SFMono-Regular", Consolas, monospace',
  "--ss-radius-window": "10px",
  "--ss-radius-lg": "10px",
  "--ss-radius-md": "8px",
  "--ss-radius-sm": "5px",
  "--ss-shadow-window": "0 0 0 1px rgba(27, 25, 35, 0.07), 0 14px 30px -16px rgba(27, 25, 35, 0.28)",
};

const bySlug = (slug: string) => projects.find((project) => project.slug === slug);

// The slot decides the stage's design size, so a stage is always 1:1 and never
// letterboxed inside its crop.
function useSlot() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 360, h: 260 });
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

function Tile({
  slug,
  kicker,
  name,
  line,
  live,
  hero,
  children,
}: {
  slug: string;
  kicker: string;
  name: string;
  line: string;
  live?: string;
  hero?: boolean;
  children: (size: { w: number; h: number }) => React.ReactNode;
}) {
  const [ref, size] = useSlot();
  return (
    <article className={`ws-tile${hero ? " ws-tile--hero" : ""}`}>
      <div ref={ref} className="ws-picture">
        {children(size)}
      </div>
      <div className="ws-copy">
        <p className="ws-kicker">{kicker}</p>
        <h3 className="ws-name">
          <Link href={`/projects/${slug}`}>{name}</Link>
        </h3>
        <p className="ws-line">{line}</p>
        {live ? (
          <a className="ws-live" href={live}>
            Live app <Arrow direction="right" size={12} />
          </a>
        ) : (
          <span className="ws-live ws-live--blank" aria-hidden />
        )}
      </div>
    </article>
  );
}

/* ---------------- Chat (hero UI) ---------------- */

const CONTACTS: { name?: string; selected?: boolean; online?: boolean; bar?: number }[] = [
  { name: "Aarav Mehta", selected: true, online: true },
  { name: "Diya Rao" },
  { name: "Kabir Shah" },
  { bar: 54 },
  { bar: 42 },
  { bar: 60 },
  { bar: 48 },
  { bar: 36 },
];

function Chat({ on, wide }: { on: boolean; wide: boolean }) {
  const sidebar = (
    <div className="ws-side">
      <div className="ws-search">
        <Icon name="search" size={12} />
        <Bar w={70} h={6} tone={2} />
        <Icon name="plus" size={12} className="ws-search-new" />
      </div>
      {CONTACTS.map((contact, i) =>
        contact.name ? (
          <Row
            key={i}
            pad={7}
            selected={contact.selected}
            className="ws-contact"
            lead={<Avatar name={contact.name} size={20} tone={contact.selected ? "accent" : "person"} />}
            title={<Text className="ws-contact-name">{contact.name}</Text>}
            meta={contact.online ? <span className="ws-online" aria-hidden /> : undefined}
          />
        ) : (
          <Row
            key={i}
            pad={7}
            className="ws-contact"
            lead={<Bar w={20} h={20} r={10} tone={2} />}
            title={<Bar w={contact.bar!} h={6} tone={3} />}
          />
        ),
      )}
    </div>
  );

  const thread = (
    <div className="ws-chat">
      <div className="ws-chat-head">
        <Avatar name="Aarav Mehta" size={24} tone="accent" />
        <span className="ws-who">
          <Text className="ws-chat-name">Aarav Mehta</Text>
          <span className="ws-status">
            <i aria-hidden /> online
          </span>
        </span>
      </div>
      <div className="ws-thread">
        <span className="ws-day">Today</span>
        <div className="ws-msg" data-from="them">
          <Text wrap>Can you share the updated deck?</Text>
        </div>
        <div className="ws-msg" data-from="me">
          <Text wrap>Just sent it — v3 with the new numbers.</Text>
        </div>
        <div className="ws-msg" data-from="them">
          <Text wrap>The pricing slide?</Text>
        </div>
        <div className="ws-msg" data-from="me">
          <Text wrap>Page 6. Old figure is in the notes.</Text>
        </div>
        <Collapse open={on} reveal="drop" from="below" className="ws-drop">
          <div className="ws-msg" data-from="them">
            <Text wrap>Got it. This is perfect.</Text>
          </div>
        </Collapse>
      </div>
      <div className="ws-composer">
        <span className="ws-field">
          <Bar w={96} h={6} tone={2} />
        </span>
        <span className="ws-send">
          <Icon name="send" size={13} filled />
        </span>
      </div>
    </div>
  );

  return (
    <Window
      url="chit-chat-tgog.onrender.com"
      className="ws-window"
      sidebar={wide ? sidebar : undefined}
      sidebarWidth={150}
    >
      {thread}
    </Window>
  );
}

function ChatTile() {
  const chat = bySlug("chit-chat")!;
  return (
    <Tile
      slug={chat.slug}
      kicker={chat.category}
      name={chat.name}
      line="Messages, presence and image sharing over Socket.IO."
      live={chat.liveUrl}
      hero
    >
      {(size) => (
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(0)}
          tokens={LOOK}
          className="ws-stage"
        >
          {(state) => <Chat on={state.on} wide={size.w >= 520} />}
        </Stage>
      )}
    </Tile>
  );
}

/* ---------------- Shop (UI) ---------------- */

const SIZES = ["S", "M", "L", "XL"];

function Shop({ on }: { on: boolean }) {
  return (
    <div className="ws-cart">
      <div className="ws-cart-head">
        <Text className="ws-cart-title">Your bag</Text>
        <span className="ws-cart-count">3 items</span>
      </div>
      <div className="ws-item">
        <span className="ws-thumb ws-thumb--tee" aria-hidden />
        <div className="ws-item-body">
          <Text className="ws-item-name">Oversized Tee</Text>
          <Text className="ws-item-meta">Charcoal</Text>
          <div className="ws-sizes">
            {SIZES.map((size) => (
              <span
                key={size}
                className="ws-size"
                data-on={on && size === "L" ? "" : undefined}
                data-off={!on && size === "M" ? "" : undefined}
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="ws-item ws-item--dim">
        <span className="ws-thumb ws-thumb--pants" aria-hidden />
        <div className="ws-item-body">
          <Text className="ws-item-name">Cargo Pants</Text>
          <Text className="ws-item-meta">Sand · 32</Text>
        </div>
      </div>
      <div className="ws-item ws-item--dim">
        <span className="ws-thumb ws-thumb--beanie" aria-hidden />
        <div className="ws-item-body">
          <Text className="ws-item-name">Ribbed Beanie</Text>
          <Text className="ws-item-meta">Black · One size</Text>
        </div>
      </div>
      <div className="ws-total">
        <span className="ws-total-label">Subtotal</span>
        <Count className="ws-total-value" value={on ? 132 : 128} format={(n) => `$${n}`} />
      </div>
      <span className="ws-checkout">Checkout</span>
    </div>
  );
}

function ShopTile() {
  const shop = bySlug("supperfastshop")!;
  return (
    <Tile
      slug={shop.slug}
      kicker={shop.category}
      name={shop.name}
      line="A size-aware bag, from product to Stripe Checkout."
      live={shop.liveUrl}
    >
      {(size) => (
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(1)}
          tokens={LOOK}
          className="ws-stage"
        >
          {(state) => <Shop on={state.on} />}
        </Stage>
      )}
    </Tile>
  );
}

/* ---------------- Feed (UI) ---------------- */

function Feed({ on }: { on: boolean }) {
  return (
    <div className="ws-feed">
      <div className="ws-post">
        <div className="ws-post-head">
          <Avatar name="Meera Nair" size={26} tone="person" />
          <span className="ws-who">
            <Text className="ws-post-name">Meera Nair</Text>
            <Text className="ws-post-time">2h</Text>
          </span>
          <Icon name="more" size={14} className="ws-post-more" />
        </div>
        <Text className="ws-post-text" wrap>
          Shot this on the way up to Kasol. The light was unreal.
        </Text>
        <span className="ws-post-img" aria-hidden />
        <div className="ws-post-foot">
          <span className="ws-like" data-on={on || undefined}>
            <Icon name="heart" size={14} filled={on} />
            <Count value={on ? 128 : 127} duration={520} />
          </span>
          <span className="ws-comment">
            <Icon name="send" size={13} />
            12
          </span>
        </div>
      </div>
    </div>
  );
}

function FeedTile() {
  const feed = bySlug("be2gether")!;
  return (
    <Tile
      slug={feed.slug}
      kicker={feed.category}
      name={feed.name}
      line="Feed, profiles, follows and notifications."
      live={feed.liveUrl}
    >
      {(size) => (
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(2)}
          tokens={LOOK}
          className="ws-stage"
        >
          {(state) => <Feed on={state.on} />}
        </Stage>
      )}
    </Tile>
  );
}

/* ---------------- Snapper (object) ---------------- */

function Snap({ on }: { on: boolean }) {
  return (
    <div className="ws-desk">
      <span className="ws-desk-bar" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <span className="ws-win ws-win--a" aria-hidden>
        <i />
        <b />
      </span>
      <span className="ws-win ws-win--b" data-on={on || undefined} aria-hidden>
        <i />
        <b />
      </span>
      <span className="ws-win ws-win--c" aria-hidden>
        <i />
        <b />
      </span>
      <span className="ws-guide" data-on={on || undefined} aria-hidden />
    </div>
  );
}

function SnapperTile() {
  const snapper = bySlug("snapper")!;
  return (
    <Tile
      slug={snapper.slug}
      kicker={snapper.category}
      name={snapper.name}
      line="Find, switch and snap windows from the menu bar."
    >
      {(size) => (
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(3)}
          tokens={LOOK}
          className="ws-stage"
        >
          {(state) => <Snap on={state.on} />}
        </Stage>
      )}
    </Tile>
  );
}

/* ---------------- Audit (component + pin) ---------------- */

function Audit({ on }: { on: boolean }) {
  return (
    <div className="ws-audit">
      <div className="ws-frag">
        <Bar w={58} h={7} tone={4} />
        <span className="ws-input">
          <Bar w={78} h={5} tone={2} />
        </span>
        <span className="ws-input">
          <Bar w={52} h={5} tone={2} />
        </span>
        <span className="ws-area">
          <Bar w={104} h={5} tone={2} />
        </span>
        <span className="ws-btn">Save changes</span>
        <span className="ws-marker" data-on={on || undefined} aria-hidden />
      </div>
      <span className="ws-rule" data-on={on || undefined}>
        <span className="ws-rule-head">
          <i aria-hidden />
          <Text className="ws-rule-label">Rule</Text>
        </span>
        <Text className="ws-rule-key">border-radius</Text>
        <span className="ws-rule-vals">
          <Text className="ws-rule-was">4px</Text>
          <Text className="ws-rule-now">8px</Text>
        </span>
        <Text className="ws-rule-foot">computed style</Text>
      </span>
    </div>
  );
}

function AuditTile() {
  const audit = bySlug("ui-audit")!;
  return (
    <Tile
      slug={audit.slug}
      kicker={audit.category}
      name={audit.name}
      line="Flags where a page's computed styles break your rules."
    >
      {(size) => (
        <Stage<Beat>
          width={size.w}
          height={size.h}
          initial={before}
          poster={after}
          play="once"
          script={beat(4)}
          tokens={LOOK}
          className="ws-stage"
        >
          {(state) => <Audit on={state.on} />}
        </Stage>
      )}
    </Tile>
  );
}

export default function WorkSet() {
  return (
    <div className="ws-set">
      <div className="ws-grid">
        <ChatTile />
        <ShopTile />
        <FeedTile />
        <SnapperTile />
        <AuditTile />
      </div>
      <p className="ws-note">Product screens are illustrations. Names, posts and prices are sample data.</p>
    </div>
  );
}
