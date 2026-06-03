// ─── Plot Detail · Components ──────────────────────────────
// Each block is a small, single-purpose component with
// well-typed props. The data-component attribute is what the
// "show outlines" tool reads, and is also the recommended
// UMG widget name when porting to Unreal.

const { useState } = React;

/* ── 1) StatusBar ──────────────────────────────────────── */
function StatusBar({ time = "9:41" }) {
  return (
    <div className="statusbar" data-component="StatusBar">
      <span className="time">{time}</span>
      <div className="right">
        <IconSignal />
        <IconWifi />
        <IconBattery />
      </div>
    </div>
  );
}

/* ── 2) BalancePill ────────────────────────────────────── */
function BalancePill({ amount, currency = "KC" }) {
  return (
    <div className="balance-pill" data-component="BalancePill">
      <IconCoin size={20} />
      <span>Balance: {amount} {currency}</span>
    </div>
  );
}

/* ── 3) Map (grid background) ──────────────────────────── */
function MapBackground() {
  // A handful of randomly-shaded cells to give the grid texture.
  // Deterministic seed so the pattern is stable.
  const cells = [
    [1, 2, 0.06], [3, 1, 0.04], [5, 3, 0.05], [0, 4, 0.05],
    [4, 5, 0.04], [2, 6, 0.06], [5, 7, 0.05], [1, 8, 0.04],
    [3, 9, 0.05], [0, 11, 0.06], [4, 12, 0.04],
  ];
  return (
    <div className="map" data-component="MapBackground">
      <div className="map-grid" />
      {cells.map(([c, r, o], i) => (
        <div
          key={i}
          className="map-cell"
          style={{
            left:   c * 64 + (c % 2 ? 8 : 0),
            top:    r * 64,
            background: `rgba(255,255,255,${o})`,
          }}
        />
      ))}
    </div>
  );
}

/* ── 4) PlotHotspot ────────────────────────────────────── */
function PlotHotspot({ x = 70, y = 28, onTap }) {
  return (
    <div
      className="hotspot"
      data-component="PlotHotspot"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={onTap}
      role="button"
    >
      <div className="ring ring-3" />
      <div className="ring ring-2" />
      <div className="ring ring-1" />
      <div className="pulse" />
      <div className="plot-tile" />
    </div>
  );
}

/* ── 5) HintBubble ─────────────────────────────────────── */
function HintBubble({ x = 78, y = 18, title, subtitle, footnote }) {
  return (
    <div
      className="hint"
      data-component="HintBubble"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div className="hint-title">
        <span style={{ fontSize: 14 }} aria-hidden="true">👆</span>
        {title}
      </div>
      {subtitle && <div>{subtitle}</div>}
      {footnote && <div className="hint-foot">{footnote}</div>}
    </div>
  );
}

/* ── 6) Grabber ────────────────────────────────────────── */
function Grabber() {
  return (
    <div className="grabber" data-component="Grabber">
      <IconDragHandle />
    </div>
  );
}

/* ── 7) TagPill ────────────────────────────────────────── */
function TagPill({ label, icon, accent = "gold" }) {
  return (
    <span className={`tag-pill ${accent}`} data-component="TagPill">
      {icon === "star" && <IconStar />}
      {label}
    </span>
  );
}

/* ── 8) TitleBlock ─────────────────────────────────────── */
function TitleBlock({ name, nameAr, location }) {
  return (
    <header className="title-block" data-component="TitleBlock">
      <h1 className="name">{name}</h1>
      {nameAr && <div className="name-ar" dir="rtl">{nameAr}</div>}
      {location && <div className="location">{location}</div>}
    </header>
  );
}

/* ── 9) StatCard ───────────────────────────────────────── */
function StatCard({ label, value, hint, tone = "default" }) {
  return (
    <div className={`stat-card tone-${tone}`} data-component="StatCard">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      {hint && <div className="sub">{hint}</div>}
    </div>
  );
}

/* ── 10) StatGrid ──────────────────────────────────────── */
function StatGrid({ stats }) {
  return (
    <div className="stat-grid" data-component="StatGrid">
      {stats.map((s, i) => <StatCard key={i} {...s} />)}
    </div>
  );
}

/* ── 11) AboutCard ─────────────────────────────────────── */
function AboutCard({ title, body }) {
  return (
    <div className="about-card" data-component="AboutCard">
      <div className="label">{title}</div>
      <div className="body">
        {body.map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </div>
  );
}

/* ── 12) ClaimButton ───────────────────────────────────── */
function ClaimButton({ label, sublabel, onClick }) {
  return (
    <button className="claim-btn" data-component="ClaimButton" onClick={onClick}>
      <span className="label-en">{label}</span>
      {sublabel && <span className="sublabel" dir="rtl">{sublabel}</span>}
    </button>
  );
}

/* ── 13) SecondaryAction ───────────────────────────────── */
function SecondaryAction({ prefix, amount, onClick }) {
  return (
    <button className="secondary-action" data-component="SecondaryAction" onClick={onClick}>
      {prefix} <b>{amount}</b>
    </button>
  );
}

Object.assign(window, {
  StatusBar, BalancePill, MapBackground, PlotHotspot, HintBubble,
  Grabber, TagPill, TitleBlock, StatCard, StatGrid, AboutCard,
  ClaimButton, SecondaryAction,
});
