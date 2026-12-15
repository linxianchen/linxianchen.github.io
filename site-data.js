/* Personal homepage configuration.
 * Edit this single file to update your profile, links, selected work,
 * open-source highlights, or future publications without touching HTML or CSS.
 */
window.SITE_DATA = {
  profile: {
    name: "Xianchen Lin",
    handle: "@linxianchen",
    eyebrow: "Embodied AI · Communications · Systems",
    tagline:
      "Exploring embodied intelligence, communications systems, and practical AI tooling. Building clean foundations and sharing selected work as it matures.",
    statusNote: "Building foundational work — selected projects coming soon.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/linxianchen",
        primary: true,
        external: true,
      },
      {
        label: "Selected Work",
        href: "#work",
        primary: false,
        external: false,
      },
      {
        label: "Archive",
        href: "#publications",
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
        "Robotics middleware, physical simulation, and embodied intelligence pipelines with reproducible evaluation.",
      tags: ["Robotics", "Simulation", "Embodied AI"],
    },
    {
      index: "02",
      title: "Communications & Protocols",
      summary:
        "Wireless communications, network protocols, and signal processing grounded in clean systems principles.",
      tags: ["Wireless", "Networking", "Signal Processing"],
    },
    {
      index: "03",
      title: "AI Systems & Tooling",
      summary:
        "Structured data workflows, autonomous agents, and lightweight software tools built for clarity and reliability.",
      tags: ["Python", "Systems", "AI Agents"],
    },
  ],

  /* Leave empty until you want to feature major open-source work.
   * When populated, the Open Source section automatically appears.
   * Example entry:
   * {
   *   repo: "owner/repo",
   *   pr: "#123",
   *   title: "Concise contribution title",
   *   area: "Domain",
   *   summary: "One-line impact summary.",
   *   href: "https://github.com/owner/repo/pull/123",
   *   status: "Merged"
   * }
   */
  openSource: [],

  projects: [
    {
      category: "Engineering",
      title: "Featured Projects",
      summary:
        "Reserved for major open-source systems, robotics prototypes, and communications tools as they reach release quality.",
      meta: ["Coming Soon", "Open Source"],
      href: "https://github.com/linxianchen",
      cta: "GitHub Profile",
    },
    {
      category: "Research & Writing",
      title: "Technical Notes & Benchmarks",
      summary:
        "Reserved for reproducible experiments, architecture notes, and research write-ups as ongoing work matures.",
      meta: ["In Progress", "Reproducible Research"],
      href: "https://github.com/linxianchen",
      cta: "Follow Updates",
    },
  ],

  /* Leave empty until you have papers/preprints you want to list.
   * Example entry:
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
    note: "Xianchen Lin · Minimalist personal homepage hosted on GitHub Pages.",
    links: [
      { label: "GitHub", href: "https://github.com/linxianchen" },
    ],
  },
};
