// ─── Plot Detail data ───────────────────────────────────────
// All copy + values live here. Swap any of these to re-skin
// the screen. In Unreal, this maps to a UDataAsset / struct
// you can bind to the widget.
window.PLOT_DETAIL_DATA = {
  topBar: {
    time: "9:41",
    balance: { amount: 50, currency: "KC" },
  },

  hotspot: {
    // Position on the map grid as % of map area
    x: 55,
    y: 22,
    hint: {
      title: "Tap this plot",
      subtitle: "to see details",
      footnote: "(it's your free FSA plot)",
    },
  },

  plot: {
    tags: [
      { label: "FAIR-START", icon: "star",   accent: "gold"  },
      { label: "0 KC FREE",  icon: null,     accent: "green" },
    ],
    name: "AlSinaiyah-Mini-04827",
    nameAr: "الصناعية — قطعة صغيرة",
    location: "Block 14 · Street 7 · 380m from King Saud Mosque",

    stats: [
      { label: "Size",            value: "Mini · 320 m²",  hint: null,             tone: "default" },
      { label: "Worth",           value: "8,400 KC",       hint: null,             tone: "default" },
      { label: "Stand-alone rent",value: "4 KC / mo",      hint: "on its own",     tone: "green"   },
      { label: "In collection",   value: "+10% boost",     hint: "with collection set", tone: "green" },
    ],

    about: {
      title: "About this plot",
      body: [
        "Walking distance to the souq and metro line 3.",
        "High demand from young professional NPCs.",
      ],
    },

    cta: {
      primary: {
        label: "Claim with FSA — free",
        sublabel: "أعتمد لي شراء قطعتي المجانية",
        action: "claim_fsa",
      },
      secondary: {
        prefix: "Or buy outright for",
        amount: "8,400 KC",
        action: "buy_outright",
      },
    },
  },
};
