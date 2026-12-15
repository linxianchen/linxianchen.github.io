/* Personal homepage configuration.
 * Edit this single file to update your profile, links, open-source PRs,
 * projects, or future publications without touching HTML or CSS.
 */
window.SITE_DATA = {
  profile: {
    name: "Xianchen Lin",
    handle: "@linxianchen",
    eyebrow: "Embodied AI · Communications · Open Source",
    tagline:
      "Exploring embodied intelligence, communications systems, and practical AI tooling. Building clean open-source fixes and lightweight autonomous systems in the open.",
    statusNote: "Building foundational research & open-source engineering.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/linxianchen",
        primary: true,
        external: true,
      },
      {
        label: "Apify Store",
        href: "https://apify.com/matthew_lin",
        primary: false,
        external: true,
      },
      {
        label: "Open Source",
        href: "#open-source",
        primary: false,
        external: false,
      },
    ],
  },

  focusAreas: [
    {
      index: "01",
      title: "Embodied AI & Robotics",
      summary:
        "Robotics middleware, physics simulation accuracy, and sensor pipelines with reproducible verification.",
      tags: ["ROS 2", "Genesis", "Physics Simulation"],
    },
    {
      index: "02",
      title: "Communications & Protocols",
      summary:
        "Wireless link layers, real-time media transport, and protocol compliance grounded in IEEE and IETF specs.",
      tags: ["IEEE 802.11", "WebRTC / RTP", "Signal Processing"],
    },
    {
      index: "03",
      title: "AI Systems & Automation",
      summary:
        "Structured web data extraction, probabilistic forecasting pipelines, and reliable agent workflows.",
      tags: ["Python", "Data Pipelines", "AI Agents"],
    },
  ],

  openSource: [
    {
      repo: "ros2/ros2cli",
      pr: "#1463",
      title: "Fix before_invocation parameter count for bound method hooks",
      area: "ROS 2 Middleware",
      summary:
        "Corrected bound-method signature inspection so ROS 2 CLI extension hooks no longer miscount self parameters.",
      href: "https://github.com/ros2/ros2cli/pull/1463",
      status: "Open",
    },
    {
      repo: "secdev/scapy",
      pr: "#5349",
      title: "dot11: fix Control Frame Extension (cfe) bit order",
      area: "IEEE 802.11",
      summary:
        "Aligned Control Frame Extension bit layout with IEEE 802.11-2020 section 9.2.4.1.1 across build and dissection.",
      href: "https://github.com/secdev/scapy/pull/5349",
      status: "Open",
    },
    {
      repo: "aiortc/aiortc",
      pr: "#1543",
      title: "Limit video SRTP datagrams to 1200 bytes",
      area: "WebRTC / RTP",
      summary:
        "Consolidated video RTP payload sizing to avoid IPv6 and VPN path-MTU fragmentation on encrypted video frames.",
      href: "https://github.com/aiortc/aiortc/pull/1543",
      status: "Open",
    },
  ],

  projects: [
    {
      category: "Public Tools",
      title: "Structured Web & AI Data Extractors",
      summary:
        "A small suite of focused data-extraction actors built for AI-ready crawling, RFC 9309 crawler auditing, and open public-procurement APIs.",
      meta: ["Python", "Apify Store", "OCDS / llms.txt"],
      href: "https://apify.com/matthew_lin",
      cta: "View on Apify",
    },
    {
      category: "Research & Writing",
      title: "Notes & Publications Archive",
      summary:
        "This space is reserved for technical write-ups, reproducible benchmarks, and research publications as ongoing work matures.",
      meta: ["In Progress", "Reproducible Research"],
      href: "https://github.com/linxianchen",
      cta: "Follow on GitHub",
    },
  ],

  /* Leave publications empty until you have papers/preprints you want to list.
   * When ready, add objects of the form:
   * {
   *   year: "2026",
   *   title: "Paper Title",
   *   authors: "Xianchen Lin, ...",
   *   venue: "Conference / Preprint",
   *   links: [{ label: "PDF", href: "..." }, { label: "Code", href: "..." }]
   * }
   */
  publications: [],

  footer: {
    note: "Xianchen Lin · Built with minimal HTML, CSS, and vanilla JavaScript.",
    links: [
      { label: "GitHub", href: "https://github.com/linxianchen" },
      { label: "Apify", href: "https://apify.com/matthew_lin" },
    ],
  },
};
