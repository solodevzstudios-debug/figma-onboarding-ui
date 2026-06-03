// ─── App: assembles all components into the screen ─────────
// This is the only place data flows into the components.
// In Unreal: this maps to the parent UMG widget binding the
// data-asset values into child widgets.

const { useState: useStateApp, useEffect } = React;

function PlotDetailScreen() {
  const data = window.PLOT_DETAIL_DATA;
  const [showOutlines, setShowOutlines] = useStateApp(false);
  const [hintVisible, setHintVisible] = useStateApp(true);
  const [claimed, setClaimed] = useStateApp(false);

  const handleClaim = () => {
    setClaimed(true);
    alert("→ FSA claim flow (C-11 Securing Ownership)");
    setTimeout(() => setClaimed(false), 1200);
  };
  const handleBuy = () => alert("→ Buy outright for 8,400 KC");

  return (
    <div className="stage">
      <div className={`phone ${showOutlines ? "show-outlines" : ""}`} data-component="PlotDetailScreen">

        {/* Map layer */}
        <MapBackground />
        <PlotHotspot
          x={data.hotspot.x}
          y={data.hotspot.y}
          onTap={() => setHintVisible(false)}
        />
        {hintVisible && (
          <HintBubble
            x={data.hotspot.x + 7}
            y={data.hotspot.y - 8}
            title={data.hotspot.hint.title}
            subtitle={data.hotspot.hint.subtitle}
            footnote={data.hotspot.hint.footnote}
          />
        )}

        {/* Chrome (top) */}
        <StatusBar time={data.topBar.time} />
        <div className="topbar" data-component="TopBar">
          <BalancePill
            amount={data.topBar.balance.amount}
            currency={data.topBar.balance.currency}
          />
        </div>

        {/* Bottom sheet */}
        <section className="sheet" data-component="BottomSheet">
          <Grabber />

          <div className="tag-row" data-component="TagRow">
            {data.plot.tags.map((t, i) => (
              <TagPill key={i} label={t.label} icon={t.icon} accent={t.accent} />
            ))}
          </div>

          <TitleBlock
            name={data.plot.name}
            nameAr={data.plot.nameAr}
            location={data.plot.location}
          />

          <StatGrid stats={data.plot.stats} />

          <AboutCard
            title={data.plot.about.title}
            body={data.plot.about.body}
          />

          <ClaimButton
            label={claimed ? "Claiming…" : data.plot.cta.primary.label}
            sublabel={data.plot.cta.primary.sublabel}
            onClick={handleClaim}
          />
          <SecondaryAction
            prefix={data.plot.cta.secondary.prefix}
            amount={data.plot.cta.secondary.amount}
            onClick={handleBuy}
          />
        </section>
      </div>

      {/* Dev / Unreal handoff helper */}
      <ToolsPanel showOutlines={showOutlines} setShowOutlines={setShowOutlines} />
    </div>
  );
}

function ToolsPanel({ showOutlines, setShowOutlines }) {
  const exportSvg = () => {
    // Render the phone DOM to an SVG-like outline by snapshotting computed
    // styles isn't trivial inline — we just open the page itself for printing.
    alert(
      "Dev export tips:\n\n" +
      "• Hover any component in DevTools — every block has a [data-component] tag matching its UMG widget name.\n" +
      "• To paste into Figma: right-click the page → Inspect → copy the .phone outerHTML, paste into Figma's html.to.design plugin.\n" +
      "• Icons are all inline SVG — right-click any icon → copy → paste into Figma as vector.\n" +
      "• Tokens are in plot-detail/styles.css under :root — map them 1:1 to Unreal's USlateColor / FSlateBrush palette."
    );
  };

  return (
    <aside className="tools" id="tools">
      <h4>Component Inspector</h4>
      <p>This screen is built from <b>13 reusable components</b>. Each one carries a <code style={{ background: "#0a0c12", padding: "1px 5px", borderRadius: 3 }}>data-component</code> tag matching its proposed UMG widget name.</p>

      <div className="row">
        <button onClick={() => setShowOutlines(v => !v)}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: showOutlines ? "#00e5ff" : "#444a5e", display: "inline-block" }}></span>
          {showOutlines ? "Hide component outlines" : "Show component outlines"}
        </button>
        <button onClick={exportSvg}>📋 Handoff tips</button>
      </div>

      <div className="legend">
        <div className="legend-row"><span className="sw" style={{ background: "#f7b801" }}></span>Gold — FSA / primary plot</div>
        <div className="legend-row"><span className="sw" style={{ background: "#10b981" }}></span>Green — money / claim</div>
        <div className="legend-row"><span className="sw" style={{ background: "#06b6d4" }}></span>Cyan — info / about</div>
        <div className="legend-row"><span className="sw" style={{ background: "#8b5cf6" }}></span>Purple — promo / reward</div>
      </div>
    </aside>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<PlotDetailScreen />);
