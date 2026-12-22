export interface Project {
  name: string;
  dates: string;
  /** Most recent month of work (YYYY-MM). Drives the "Latest projects" list on the home page. */
  sortDate: string;
  /** One-line version for the compact tiles on the home page. */
  summary: string;
  /** Shown before the project name. */
  emoji?: string;
  bullets: string[];
  tags?: string[];
  link?: string;
  linkLabel?: string;
  secondaryLinks?: { label: string; href: string }[];
  noLinkLabel?: string;
  note?: string;
}

export const aiProjects: Project[] = [
  {
    name: "Roles and Leadership Among AI Agents",
    dates: "Dec 2026 – Present",
    sortDate: "2026-12",
    emoji: "🏘️",
    summary: "Do AI agents form stable roles and leaders over long-horizon tasks? Coding 2,600+ AI Village messages with an organizational-psychology scheme.",
    bullets: [
      "Studying whether AI agents form stable social roles and leadership hierarchies on long-horizon tasks, and whether these patterns differ by model family. The AI Village has 64 agents from 8+ model families working together for days or weeks at a time on open-ended, real-world goals.",
      "Adapted act4teams, an organizational-psychology scheme for coding team interaction, into a sentence-level codebook for agent chat, with AI-specific codes and a proposal-and-uptake layer to measure whose ideas other agents act on.",
      "Built a reproducible Python pipeline; the pilot on a five-day park-cleanup goal split 2,632 agent messages from 12 agents into 17,285 coding units. Next: validate an LLM coder against hand codes, then cluster agents into roles.",
    ],
    tags: ["AI Village Data Scout", "Python", "Multi-Agent", "Organizational Psychology"],
    link: "/ai-village-roles.pdf",
    linkLabel: "Read the findings (PDF)",
  },
  {
    name: "Honest to Each Other, Costly to Customers",
    dates: "Nov 2026",
    sortDate: "2026-11",
    emoji: "🔋",
    summary: "448 negotiation games testing whether rival teams of AI agents lie or collude while co-writing a safety standard.",
    bullets: [
      "Studied deception and collusion when rival teams of AI agents co-write a home-battery safety standard, running 448 negotiation games across 8 conditions that varied stakes, monitoring, and rivalry.",
      "Found that pressure made agents consider deception more often but not act on it; outright lies were rare, while quiet hiding and loophole-trading at customers' expense were common. Findings were verified by two independent AI judges plus code-based checks.",
    ],
    tags: ["Apart Swarm Hackathon", "Top 25% of Submissions", "Python", "AI Safety", "Multi-Agent"],
    link: "https://apartresearch.com/sprints/projects/honest-to-each-other-costly-to-customers-deception-and-collusion-when-rival-ai-teams-write-safety-rules-2vxi19lcwh",
    linkLabel: "Full Paper",
    secondaryLinks: [{ label: "GitHub", href: "https://github.com/naeema-scopes/rival-ai-team-behavior" }],
  },
  {
    name: "The Love Machine",
    dates: "Dec 2018 – Mar 2020",
    sortDate: "2020-03",
    emoji: "💘",
    summary: "AI matchmaking platform that paired 3,000+ Georgia Tech students using a genetic-algorithm model.",
    tags: ["Founder", "AI + Web"],
    bullets: [
      "Founded and built an AI-powered matchmaking platform that paired 3,000+ Georgia Tech students using a genetic-algorithm compatibility model.",
      "Culminated in a campus-wide Valentine's Day match reveal event.",
    ],
    link: "/love-machine",
    linkLabel: "Case Study",
    secondaryLinks: [
      { label: "Towards Data Science", href: "https://medium.com/data-science/the-love-machine-learning-2cfa524a8c78" },
      { label: "The Politics of Romance", href: "https://medium.com/swlh/the-politics-of-romance-fb41dbad5f19" },
      { label: "Media Coverage", href: "/love-machine#media-coverage" },
    ],
  },
  {
    name: "Compliment Machine",
    dates: "Jan 2017",
    sortDate: "2017-01",
    emoji: "📸",
    summary: "Award-winning hackathon app that compliments user photos using computer vision and sentiment analysis.",
    bullets: [
      "Web app using Clarifai's vision API and NLTK's sentiment analysis to compliment user photos.",
      "Won \"Best Use of Clarifai API\" and the \"Hack Harassment Award\" at SwampHacks, an early example of designing ML-driven interpersonal software with safeguards against harmful use.",
    ],
    tags: ["JavaScript", "Clarifai", "NLTK"],
    link: "https://github.com/chsahit/ComplimentMachine",
    linkLabel: "View on GitHub",
  },
];

export const dataVizProjects: Project[] = [
  {
    name: "A History of Western Typography",
    dates: "May 2020",
    sortDate: "2020-05",
    emoji: "🔤",
    summary: "Interactive scrolling visualization of how historical events shaped Western typography.",
    bullets: ["Interactive scrolling visualization examining how historical events shaped the development of typography."],
    tags: ["Data Viz", "JavaScript"],
    link: "https://vawilson.github.io/projects/typography_tree_story/",
    linkLabel: "View Site",
    secondaryLinks: [{ label: "GitHub", href: "https://github.com/vawilson/Typography_Tree" }],
  },
  {
    name: "Exploratory Genetic Data Analysis Tool",
    dates: "Jul 2017",
    sortDate: "2017-07",
    emoji: "🧬",
    summary: "Tool built with Institut Pasteur to explore gene expression data with PCA, t-SNE, and clustering.",
    bullets: ["Built with Institut Pasteur to explore gene expression data using PCA, t-SNE, Scree Plots, and K-means clustering."],
    tags: ["R", "PCA", "Clustering"],
    link: "https://github.com/vawilson/Exploratory-Genetic-Data-Analysis-Tool",
    linkLabel: "View on GitHub",
  },
  {
    name: "3D Detection of Zebrafish Movement",
    dates: "Sep 2015 – Jun 2016",
    sortDate: "2016-06",
    emoji: "🐟",
    summary: "Hardware and software system tracking zebrafish movement in 3D for neuroscience research.",
    bullets: ["Hardware and software system to track zebrafish movement in 3D for a neuroscience research program."],
    tags: ["Hardware", "Computer Vision"],
    link: "https://github.com/vawilson/3D-Zebrafish-Detection",
    linkLabel: "View on GitHub",
  },
];

/** The most recent projects across every section, newest first. */
export function latestProjects(count = 3): Project[] {
  return [...aiProjects, ...dataVizProjects]
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
    .slice(0, count);
}

/** Projects shown on the home page, in this order (picked by hand, not by date). */
const HOME_PROJECTS = [
  "Roles and Leadership Among AI Agents",
  "Honest to Each Other, Costly to Customers",
  "The Love Machine",
];

export function homeProjects(): Project[] {
  const all = [...aiProjects, ...dataVizProjects];
  return HOME_PROJECTS.map((name) => {
    const p = all.find((x) => x.name === name);
    if (!p) throw new Error(`Home page project not found: ${name}`);
    return p;
  });
}
