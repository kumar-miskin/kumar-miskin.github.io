export const profile = {
  name: "Kumar Miskin",
  initials: "KM",
  title: "Machine Learning Engineer",
  subtitle: "PhD candidate in Materials Science, Johns Hopkins University",
  summary:
    "Building physics-informed ML systems that accelerate scientific discovery — graph neural networks, Bayesian optimization, and active learning for materials, energy, and space applications.",
  email: "kmiskin1@jh.edu",
  phone: "+1 (312) 975-4142",
  location: "Mountain View, CA",
  resumeUrl: "/cv.pdf",
  scholarUrl:
    "https://scholar.google.com/citations?user=AWJb6VwAAAAJ&hl=en",
  linkedinUrl: "https://www.linkedin.com/in/kumar-miskin",
  githubUrl: "https://github.com/kumar-miskin",
  twitterUrl: "https://twitter.com/KumarMiskin",
  instagramUrl: "https://instagram.com/kumar_miskin",
};

export const stats = [
  { value: "4", label: "Peer-reviewed publications" },
  { value: "53", label: "Citations" },
  { value: "2", label: "First-author papers" },
  { value: "3", label: "Continents, industry + national lab" },
];

export const focusAreas = [
  "Machine learning interatomic potentials",
  "Graph neural networks",
  "Bayesian optimization",
  "Active learning",
  "Halide perovskites",
  "Solid-state electrolytes & hydroborates",
  "Defect & radiation physics",
  "Computational materials discovery",
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  status?: string;
  firstAuthor?: boolean;
  links: { label: string; url: string }[];
};

export const publications: Publication[] = [
  {
    title:
      "How soft metal halide perovskite lattices heal following energetic particle bombardment",
    authors:
      "K. Miskin, G. Lemson, T. Arbaugh, E. Ragasa, N.Q. Le, P. Clancy",
    venue: "Journal of Materials Chemistry A",
    year: 2026,
    firstAuthor: true,
    links: [{ label: "DOI", url: "https://doi.org/10.1039/d6ta01465h" }],
  },
  {
    title: "Low-energy pathways lead to self-healing defects in CsPbBr\u2083",
    authors:
      "K. Miskin, Y. Cao, M. Marland, F. Shaikh, D.T. Moore, J.A. Marohn, P. Clancy",
    venue: "Physical Chemistry Chemical Physics",
    year: 2025,
    firstAuthor: true,
    links: [{ label: "DOI", url: "https://doi.org/10.1039/d5cp01641j" }],
  },
  {
    title:
      "PAL 2.0: A physics-driven Bayesian optimization framework for material discovery",
    authors:
      "M.S. Priyadarshini, O. Romiluyi, Y. Wang, K. Miskin, C. Ganley, P. Clancy",
    venue: "Materials Horizons",
    year: 2024,
    links: [{ label: "DOI", url: "https://doi.org/10.1039/d3mh01474f" }],
  },
  {
    title:
      "A chemistry-informed machine learning framework for closed-loop material discovery",
    authors:
      "P. Clancy, M.S. Priyadarshini, O. Romiluyi, Y. Wang, K. Miskin",
    venue: "Foundations of Molecular Modeling and Simulation",
    year: 2024,
    links: [{ label: "DOI", url: profile.scholarUrl }],
  },
  {
    title:
      "Deciphering the Dynamical and Structural Factors Controlling Na-Ion Transport in Hydroborate-based Solid Electrolytes",
    authors: "S. Yuan, I. Hsieh, K. Miskin, K. Kim, L. Wan",
    venue: "Under Revision",
    year: 2026,
    links: [],
  },
  {
    title:
      "How flyer geometry affects shock wave propagation and spall on impact",
    authors:
      "K. Miskin, M. Zhang, K. Muly, Joel, K.T. Ramesh, P. Clancy",
    venue: "In Preparation",
    year: 2026,
    firstAuthor: true,
    links: [],
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  location?: string;
  bullets: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    role: "ML Research Intern, CCMS",
    org: "Lawrence Livermore National Laboratory",
    period: "Jun 2026 \u2013 Present",
    location: "Livermore, CA",
    current: true,
    bullets: [
      "Training equivariant graph neural network interatomic potentials (Allegro, MACE, NequIP) on B\u2013H polyhedral anion clusters for large-scale MLIP-MD simulation of solid electrolytes.",
      "Building an end-to-end ML pipeline \u2014 feature engineering, feature selection, and Bayesian optimization \u2014 to discover novel hydroborate electrolyte compositions with maximized cation conductivity.",
      "Applying graph-based sequence modeling to characterize ionic reorientational dynamics over time.",
    ],
  },
  {
    role: "Doctoral Researcher, Clancy Group",
    org: "Johns Hopkins University",
    period: "Aug 2022 \u2013 Present",
    location: "Baltimore, MD",
    current: true,
    bullets: [
      "Architected PAL 2.0, a physics-informed active-learning framework combining XGBoost feature selection, Bayesian optimization, and neural-network surrogates \u2014 3\u00d7 faster convergence than SMAC/Hyperopt across 12+ benchmarks.",
      "Built hybrid GP + deep-learning surrogate models for high-dimensional search spaces, identifying top-performing perovskite photovoltaics while querying <11% of the design space.",
      "Engineered a parallelized DuckDB + Python ETL pipeline processing terabyte-scale simulation data (500k+ atoms), automating defect event detection and cutting analysis time by 90%.",
      "Discovered low-energy self-healing defect pathways in CsPbBr\u2083 via DFT + NEB \u2014 >95% agreement with experiment, published as two first-author papers.",
    ],
  },
  {
    role: "Bachelor's & Master's Thesis",
    org: "Indian Institute of Technology Bombay",
    period: "Aug 2021 \u2013 May 2022",
    location: "Mumbai, India",
    bullets: [
      "Trained CNN classifiers to identify NiTi phase transformations from 50+ MD simulations at 90%+ accuracy.",
      "Modeled Suzuki segregation in FCC Cu with LAMMPS, evaluating stacking fault energies across 50+ impurity configurations.",
      "Presented findings at ICSMA 19, an international conference in Metz, France.",
    ],
  },
  {
    role: "Computational Science Intern",
    org: "Sony, Atsugi Technology Center",
    period: "Nov 2020 \u2013 Dec 2020",
    location: "Atsugi, Japan",
    bullets: [
      "Built ML surrogate models on 200+ DFT simulations to predict solid-state battery properties, cutting simulation cost by 40%.",
      "Benchmarked surrogate predictions against held-out DFT calculations, quantifying uncertainty to prioritize candidates for synthesis.",
    ],
  },
  {
    role: "Computer Vision Intern",
    org: "Tata Power Strategic Engineering Division",
    period: "May 2020 \u2013 Jul 2020",
    location: "Pune, India",
    bullets: [
      "Deployed a YOLOv5-based real-time license-plate recognition system, improving inference throughput by 35%.",
      "Engineered an automated data preprocessing and augmentation pipeline for variable lighting, occlusion, and camera angles.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "1st Zoom, Bangalore",
    period: "May 2020 \u2013 Jul 2020",
    location: "Bengaluru, India",
    bullets: [
      "Built a real-time audio-anomaly-detection pipeline (MFCC/spectral features, SVM/RF/LSTM) at 94%+ accuracy across 10,000+ samples.",
      "Ran ablation studies across feature counts and architectures to systematically improve the precision-recall trade-off.",
    ],
  },
  {
    role: "Summer Research Intern",
    org: "New York University (Prof. Mark Tuckerman)",
    period: "Jun 2019 \u2013 Jul 2019",
    location: "New York, NY",
    bullets: [
      "Trained regression and classification ML models on XRD data from 30+ single crystals to estimate impurity concentrations with <5% error.",
      "Applied PCA and feature engineering over crystallographic structure descriptors to drive feature selection.",
    ],
  },
];

export const projects = [
  {
    name: "DevOps Genie",
    tagline:
      "Multi-agent DevOps automation SaaS with human-in-the-loop infrastructure changes.",
    bullets: [
      "Multi-agent system (LangGraph, GPT-4/Claude) that classifies intent and routes to dedicated debug or infrastructure agents.",
      "Infra agent generates Terraform/Kubernetes changes validated through custom MCP tool servers, raises a PR, and applies via Atlantis + ArgoCD.",
      "Shipped full-stack (Next.js 15, Flask, Docker, real-time chain-of-thought UI); grew to 4 customers within 3 months.",
    ],
  },
];

export const education = [
  {
    degree: "Ph.D. in Materials Science & Engineering",
    org: "Johns Hopkins University",
    period: "2022 \u2013 Feb 2027 (expected)",
    detail: "M.S. 2024 \u00b7 Advisor: Prof. Paulette Clancy \u00b7 Dissertation: physics-informed ML for scientific discovery",
  },
  {
    degree: "B.Tech Metallurgical Engineering & Materials Science + M.Tech Data Science",
    org: "Indian Institute of Technology Bombay",
    period: "2017 \u2013 2022",
    detail: "Ranked 1st in Interdisciplinary Dual Degree Program",
  },
];

export const awards = [
  { year: "2025", title: "Kai Pan & Li Wang Graduate Fellowship", org: "Johns Hopkins University" },
  { year: "2024\u201325", title: "Donald S. Rodbell Memorial Graduate Fellowship", org: "Johns Hopkins University" },
  { year: "2024", title: "Robert B. Pond Sr. Graduate Fellowship", org: "Johns Hopkins University" },
  { year: "2023", title: "Edwin D. & Rachel Lowthian Endowed Fellowship", org: "Johns Hopkins University" },
  { year: "2022", title: "Ranked 1st, Interdisciplinary Dual Degree Program", org: "IIT Bombay" },
  { year: "2017", title: "KVPY Fellow", org: "Dept. of Science & Technology, Govt. of India" },
  { year: "2015", title: "National Talent Search Scholarship (NTSE)", org: "NCERT, Govt. of India" },
];

export const service = [
  "Teaching Assistant, 3 graduate courses (Molecular Simulations, Phase Transformations, Computational Modeling) \u2014 JHU",
  "Research Mentor \u2014 supervised 4+ undergraduate and 1 graduate researcher",
  "Lab Manager, Clancy Research Group \u2014 coordinated weekly meetings for a team of 10+",
  "International Student Representative, Materials Graduate Society, JHU",
  "Mentor, IIT Bombay SMP & DAMP programs \u2014 guided 22 students",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Publications", href: "#publications" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export const pageLinks = [{ label: "Building", href: "/building" }];

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      width?: number;
      height?: number;
    }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "statgrid"; stats: { value: string; label: string }[] };

export type Article = {
  slug: string;
  title: string;
  date: string;
  description: string;
  readingTime: string;
  tags: string[];
  links: { label: string; url: string }[];
  body: ArticleBlock[];
};

export const articles: Article[] = [
  {
    "slug": "macro-receipts-issue-14",
    "title": "Stocks rose again. This time Bitcoin came too.",
    "date": "December 28, 2026",
    "description": "From Friday, Dec 18 to Thursday's early Christmas Eve close, the S&P 500 gained 1.78% and the Nasdaq 100 gained 0.64%. Bitcoin rose 8.64% on Coinbase between those same two stock-market closes. Consumers, meanwhile, got a lot gloomier.",
    "readingTime": "3 min read",
    "tags": [
      "Macro Receipts",
      "Bitcoin",
      "Markets"
    ],
    "links": [
      {
        "label": "Original on Priced In (Substack)",
        "url": "https://miskinkp.substack.com/p/stocks-rose-again-this-time-bitcoin"
      },
      {
        "label": "S&P 500 history",
        "url": "https://finance.yahoo.com/quote/%5EGSPC/history/"
      },
      {
        "label": "AP weekly recap",
        "url": "https://apnews.com/article/stocks-markets-us-china-tech-oil-trade-ceabc709c06e206927e661735bf34927"
      },
      {
        "label": "FRED Nasdaq 100",
        "url": "https://fred.stlouisfed.org/series/NASDAQ100"
      },
      {
        "label": "Nvidia",
        "url": "https://finance.yahoo.com/quote/NVDA/history/"
      },
      {
        "label": "Strategy",
        "url": "https://finance.yahoo.com/quote/MSTR/history/"
      },
      {
        "label": "gold",
        "url": "https://finance.yahoo.com/quote/GC%3DF/history/"
      },
      {
        "label": "WTI crude",
        "url": "https://finance.yahoo.com/quote/CL%3DF/history/"
      },
      {
        "label": "U.S. Treasury daily par yields",
        "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/all/202612?_format=csv&field_tdr_date_value_month=202612&page=&type=daily_treasury_yield_curve"
      },
      {
        "label": "CoinGecko daily history",
        "url": "https://www.coingecko.com/en/coins/bitcoin/historical_data"
      },
      {
        "label": "timestamp convention",
        "url": "https://docs.coingecko.com/reference/coins-id-history"
      },
      {
        "label": "Dec 18",
        "url": "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-18T20%3A55%3A00Z&end=2026-12-18T21%3A00%3A00Z&granularity=300"
      },
      {
        "label": "Dec 24",
        "url": "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-24T17%3A55%3A00Z&end=2026-12-24T18%3A00%3A00Z&granularity=300"
      },
      {
        "label": "income and price release",
        "url": "https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026"
      },
      {
        "label": "GDP release",
        "url": "https://www.bea.gov/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd"
      },
      {
        "label": "Conference Board confidence release",
        "url": "https://www.prnewswire.com/news-releases/us-consumer-confidence-retreated-in-december-302973651.html"
      },
      {
        "label": "Census",
        "url": "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
      },
      {
        "label": "Federal Reserve",
        "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
      },
      {
        "label": "NYSE hours",
        "url": "https://www.nyse.com/trade/hours-calendars/"
      },
      {
        "label": "The Market Hour",
        "url": "https://themarkethour.com/economy/week-ahead-fed-minutes-treasury-auctions-new-years-dec-28-2026"
      }
    ],
    "body": [
      {
        "type": "heading",
        "text": "The week in eight numbers"
      },
      {
        "type": "paragraph",
        "text": "Dec 18 to Dec 24 for stocks, futures and Treasury yields. Bitcoin: Dec 20 to Dec 27, UTC day ends."
      },
      {
        "type": "list",
        "items": [
          "S&P 500: 7,301.33 to 7,430.93 (+1.78%)",
          "Nasdaq 100: 27,826.76 to 28,003.51 (+0.64%)",
          "Nvidia (NVDA): $141.22 to $141.83 (+0.43%)",
          "Strategy (MSTR): $59.15 to $65.90 (+11.41%)",
          "Gold futures: $3,677.90 to $3,651.50 per troy ounce (−0.72%)",
          "WTI crude futures: $81.25 to $80.63 per barrel (−0.76%)",
          "Bitcoin: $46,416 to $49,238 · Dec 20 to Dec 27 UTC day ends (+6.08%)",
          "10-year Treasury yield: 4.98% to 5.04% (+6 bp)"
        ]
      },
      {
        "type": "paragraph",
        "text": "It was a four-session week: stocks closed early Thursday and were shut Friday. Equities are price only. Gold and WTI use quoted futures histories."
      },
      {
        "type": "heading",
        "text": "Stocks"
      },
      {
        "type": "heading",
        "text": "A second winning week, without much help from Nvidia"
      },
      {
        "type": "paragraph",
        "text": "The S&P 500 slipped on Tuesday and rose the other three days. It was its second straight weekly gain, and the AP put it back within 5% of its record."
      },
      {
        "type": "paragraph",
        "text": "Nvidia added only 0.43% for the week after dropping on Tuesday. Strategy, which holds a large amount of Bitcoin, jumped 11.41%."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-14/issue14-markets.png",
        "alt": "S&P 500, Nasdaq 100, Nvidia and Strategy at each close from December 18 to December 24, each starting at $1,000. Strategy finished well above the others.",
        "caption": "Each line scales a price series to $1,000 at the Dec 18 close. Price changes only, not total returns.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "heading",
        "text": "Bitcoin"
      },
      {
        "type": "heading",
        "text": "Up on both clocks"
      },
      {
        "type": "paragraph",
        "text": "On the stock-market clock, Coinbase's last five-minute candle before the close went from $45,637 on Friday, Dec 18 (4 PM ET) to $49,582 on Dec 24 (1 PM ET), up 8.64%. That's one exchange's price, not a market-wide one."
      },
      {
        "type": "paragraph",
        "text": "Using UTC day ends, it first fell 3.06% to $44,995 on Monday, then stood at $49,238 at Sunday's close, up 6.08% from the previous Sunday. Last week it missed the stock rally. This week it didn't."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-14/issue14-bitcoin.png",
        "alt": "Daily Bitcoin prices at UTC day end from December 20 through December 27, dipping on December 21 and rising afterwards.",
        "caption": "CoinGecko USD snapshots. A midnight UTC stamp is the close of the preceding day.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "heading",
        "text": "The economy"
      },
      {
        "type": "heading",
        "text": "Strong growth, sticky prices, a gloomier mood"
      },
      {
        "type": "paragraph",
        "text": "The Fed's preferred price gauge rose 3.8% in the year to November. Without food and energy it rose 3.4%. From October to November, the two rose 0.1% and 0.2%."
      },
      {
        "type": "paragraph",
        "text": "The final estimate of third-quarter growth held at a 4.3% annual rate. The Conference Board's consumer confidence index, though, fell 10.2 points to 92.2 in December, giving back nearly all of November's jump."
      },
      {
        "type": "heading",
        "text": "Rates and prices"
      },
      {
        "type": "heading",
        "text": "The 10-year finished above 5%"
      },
      {
        "type": "paragraph",
        "text": "The 10-year Treasury yield rose 6 basis points, from 4.98% to 5.04%. The 2-year rose 4 to 4.85%, so the gap between them went from 17 to 19 basis points."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-14/issue14-treasuries.png",
        "alt": "Two-year and ten-year U.S. Treasury par yields from December 18 to 24. The ten-year rose from 4.98% to 5.04%.",
        "caption": "U.S. Treasury daily par yields.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "paragraph",
        "text": "Gold futures fell 0.72% and WTI crude futures fell 0.76%. The WTI series now shows $81.25 for Dec 18, not the $80.69 printed last week, so this week's change uses the series' current values."
      },
      {
        "type": "heading",
        "text": "The week ahead"
      },
      {
        "type": "list",
        "items": [
          "Mon, Dec 28 · 8:30 AM ET: Census advance report on November goods trade and wholesale and retail inventories.",
          "Wed, Dec 30 · 2:00 PM ET: Minutes of the Fed meeting on December 8 and 9, when it raised rates a quarter point.",
          "Thu, Dec 31 · 8:30 AM ET: Weekly jobless claims. Stocks trade a full session; bonds are set to close early at 2:00 PM.",
          "Fri, Jan 1: U.S. stock and bond markets closed for New Year's Day."
        ]
      },
      {
        "type": "heading",
        "text": "Sources and timing"
      },
      {
        "type": "paragraph",
        "text": "Stocks: S&P 500 history, AP weekly recap, FRED Nasdaq 100, Nvidia and Strategy."
      },
      {
        "type": "paragraph",
        "text": "Futures and rates: gold, WTI crude and U.S. Treasury daily par yields."
      },
      {
        "type": "paragraph",
        "text": "Bitcoin: CoinGecko daily history and its timestamp convention; Coinbase Dec 18 and Dec 24 candles."
      },
      {
        "type": "paragraph",
        "text": "Economy: BEA's income and price release and GDP release; Conference Board confidence release."
      },
      {
        "type": "paragraph",
        "text": "Calendar: Census, Federal Reserve, NYSE hours and The Market Hour."
      },
      {
        "type": "paragraph",
        "text": "Prices and schedules checked December 27, 2026. Not investment advice."
      }
    ]
  },
  {
    "slug": "macro-receipts-issue-13",
    "title": "Stocks erased last week's losses. Bitcoin didn't follow.",
    "date": "December 21, 2026",
    "description": "From the Dec 11 to Dec 18 Friday closes, the S&P 500 gained 3.33% and the Nasdaq 100 gained 5.75%. Both also finished above their Dec 4 closes, a separate two-week comparison. Bitcoin fell 1.81% on Coinbase over the same 4 PM ET Friday-to-Friday window. The scorecard's Bitcoin row instead uses UTC day-end prices.",
    "readingTime": "4 min read",
    "tags": [
      "Macro Receipts",
      "Bitcoin",
      "Markets"
    ],
    "links": [
      {
        "label": "Original on Priced In (Substack)",
        "url": "https://miskinkp.substack.com/p/stocks-erased-last-weeks-losses-bitcoin"
      },
      {
        "label": "S&P 500 history",
        "url": "https://finance.yahoo.com/quote/%5EGSPC/history/"
      },
      {
        "label": "Reuters close and weekly recap",
        "url": "https://www.investing.com/news/stock-market-news/equities-climb-in-broad-rally-but-micron-weighs-on-chip-rally-5095535"
      },
      {
        "label": "Nasdaq index history",
        "url": "https://indexes.nasdaqomx.com/Index/ExportHistory/NDX?endDate=2026-12-19T00%3A00%3A00.000&startDate=2025-12-19T00%3A00%3A00.000&timeOfDay=EOD"
      },
      {
        "label": "FRED daily Nasdaq 100",
        "url": "https://fred.stlouisfed.org/graph/fredgraph.csv?cosd=2026-12-01&id=NASDAQ100"
      },
      {
        "label": "Nvidia",
        "url": "https://finance.yahoo.com/quote/NVDA/history/"
      },
      {
        "label": "Strategy",
        "url": "https://finance.yahoo.com/quote/MSTR/history/"
      },
      {
        "label": "Issue 12",
        "url": "https://miskinkp.substack.com/p/the-fed-hiked-treasury-yields-fell"
      },
      {
        "label": "gold",
        "url": "https://finance.yahoo.com/quote/GC%3DF/history/"
      },
      {
        "label": "WTI crude",
        "url": "https://finance.yahoo.com/quote/CL%3DF/history/"
      },
      {
        "label": "U.S. Treasury daily par yields",
        "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/all/202612?_format=csv&field_tdr_date_value_month=202612&page=&type=daily_treasury_yield_curve"
      },
      {
        "label": "Fed H.15",
        "url": "https://www.federalreserve.gov/RELEASES/H15/"
      },
      {
        "label": "Dec 9 FOMC statement",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm"
      },
      {
        "label": "CoinGecko daily history",
        "url": "https://www.coingecko.com/en/coins/bitcoin/historical_data"
      },
      {
        "label": "timestamp convention",
        "url": "https://docs.coingecko.com/reference/coins-id-history"
      },
      {
        "label": "Dec 11 candles",
        "url": "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-11T20%3A55%3A00Z&end=2026-12-11T21%3A10%3A00Z&granularity=300"
      },
      {
        "label": "Dec 18 candles",
        "url": "https://api.exchange.coinbase.com/products/BTC-USD/candles?start=2026-12-18T20%3A55%3A00Z&end=2026-12-18T21%3A10%3A00Z&granularity=300"
      },
      {
        "label": "candle methodology",
        "url": "https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles"
      },
      {
        "label": "PCE and income release",
        "url": "https://www.bea.gov/node/43028"
      },
      {
        "label": "GDP release",
        "url": "https://www.bea.gov/node/43027"
      },
      {
        "label": "Census release calendar",
        "url": "https://www.census.gov/economic-indicators/calendar-listview-2026.html"
      },
      {
        "label": "NYSE holiday hours",
        "url": "https://www.nyse.com/trade/hours-calendars/"
      }
    ],
    "body": [
      {
        "type": "heading",
        "text": "The week in eight numbers"
      },
      {
        "type": "paragraph",
        "text": "Dec 11 to Dec 18 for stocks, futures and Treasury yields. Bitcoin: Dec 13 to Dec 20, UTC day ends."
      },
      {
        "type": "list",
        "items": [
          "S&P 500: 7,066.17 to 7,301.33 (+3.33%)",
          "Nasdaq 100: 26,312.85 to 27,826.76 (+5.75%)",
          "Nvidia (NVDA): $127.53 to $141.22 (+10.73%)",
          "Strategy (MSTR): $60.16 to $59.15 (−1.68%)",
          "Gold futures: $3,743.70 to $3,677.90 per troy ounce (−1.76%)",
          "WTI crude futures: $77.20 to $80.69 per barrel (+4.52%)",
          "Bitcoin: $47,577 to $46,416 · Dec 13 to Dec 20 UTC day ends (−2.44%)",
          "10-year Treasury yield: 4.88% to 4.98% (+10 bp)"
        ]
      },
      {
        "type": "paragraph",
        "text": "Equities use regular-session closes, price only. Gold and WTI use quoted futures histories. Treasury yields use official daily readings. The 4 PM ET Bitcoin comparison is separate from this scorecard."
      },
      {
        "type": "paragraph",
        "text": "Stocks"
      },
      {
        "type": "heading",
        "text": "The rally came in the last three sessions"
      },
      {
        "type": "paragraph",
        "text": "By Tuesday's close, the S&P 500 was down 2.44% from the previous Friday and the Nasdaq 100 was down 2.22%. From Tuesday's close through Friday, they gained 5.92% and 8.16%, respectively. Both finished above their Dec 4 closes, wiping out the prior week's losses."
      },
      {
        "type": "paragraph",
        "text": "Nvidia led the four lines on the chart with a 10.73% weekly gain. Strategy rose from its Wednesday close but still finished the week down 1.68%. The two stocks ended up on opposite sides of the same rebound."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-13/issue13-markets.png",
        "alt": "S&P 500, Nasdaq 100, Nvidia and Strategy at each session close from December 11 to December 18. Each starts at $1,000. Nvidia finished highest and Strategy below $1,000.",
        "caption": "Each line scales a price series to $1,000 at the Dec 11 close. Session closes are equally spaced; the gap from one Friday to Monday spans a weekend. Price changes only, not total returns.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "paragraph",
        "text": "Bitcoin"
      },
      {
        "type": "heading",
        "text": "A weekend bounce doesn't change Friday's close"
      },
      {
        "type": "paragraph",
        "text": "Bitcoin fell 7.52% from the Dec 13 UTC close to $43,998 at Wednesday's UTC close. It finished Sunday at $46,416, 5.50% above Wednesday's UTC close but below Saturday's."
      },
      {
        "type": "paragraph",
        "text": "On the stock-market clock, Coinbase's last five-minute candle ending at 4 PM ET on the two Fridays went from $46,476 to $45,637, down 1.81%. That comparison lines up the timing with the stock closes. The scorecard and chart use CoinGecko's UTC day ends instead, and Coinbase is one venue, not a global Bitcoin fixing."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-13/issue13-bitcoin.png",
        "alt": "Daily Bitcoin prices from December 13 through December 20, recovering after the December 16 UTC close.",
        "caption": "CoinGecko USD snapshots. Midnight UTC on the source date is the close of the preceding UTC day.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "paragraph",
        "text": "Rates and prices"
      },
      {
        "type": "heading",
        "text": "The 10-year took back most of last week's drop"
      },
      {
        "type": "paragraph",
        "text": "The 10-year Treasury yield rose 10 basis points, from 4.88% to 4.98%, after falling 13 basis points the prior week. It reached 4.99% on Thursday before slipping one basis point on Friday. The 2-year yield rose 7 basis points from 4.74% to 4.81% over the week, leaving the gap between them at 17 basis points, up from 14."
      },
      {
        "type": "paragraph",
        "text": "The Fed's 4.00% to 4.25% target is for the overnight federal funds rate. The 10-year Treasury yield is a market rate for a different maturity. It fell in the hike week and rose the next week without another change in the target range. The yield readings show what moved, not why it moved."
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-13/issue13-treasuries.png",
        "alt": "Two-year and ten-year daily U.S. Treasury par yields. Both finished above their previous Friday readings.",
        "caption": "U.S. Treasury daily par yields. The Dec 18 Treasury observation comes after the Dec 17 data in the Fed's Dec 18 H.15 release.",
        "width": 1360,
        "height": 720
      },
      {
        "type": "paragraph",
        "text": "Gold futures fell 1.76% while WTI crude futures gained 4.52%. Those are changes in the quoted futures series, not retail fuel prices or the return on holding one contract through a roll."
      },
      {
        "type": "heading",
        "text": "The week ahead"
      },
      {
        "type": "list",
        "items": [
          "Wed, Dec 23 · 8:30 AM ET: November personal income and outlays, including PCE inflation; third estimate of Q3 GDP; and November advance durable goods orders.",
          "Wed, Dec 23 · 10:00 AM ET: November new residential sales.",
          "Thu, Dec 24 · 1:00 PM ET: NYSE equities close early on Christmas Eve.",
          "Fri, Dec 25: NYSE equities closed for Christmas Day."
        ]
      },
      {
        "type": "heading",
        "text": "Sources and timing"
      },
      {
        "type": "paragraph",
        "text": "Stocks: S&P 500 history and Reuters close and weekly recap; Nasdaq index history and FRED daily Nasdaq 100; Nvidia; Strategy; and Issue 12 for the prior week's close."
      },
      {
        "type": "paragraph",
        "text": "Futures and rates: gold, WTI crude, U.S. Treasury daily par yields, Fed H.15 and the Dec 9 FOMC statement."
      },
      {
        "type": "paragraph",
        "text": "Bitcoin: CoinGecko daily history and its timestamp convention; Coinbase Dec 11 candles, Dec 18 candles and candle methodology."
      },
      {
        "type": "paragraph",
        "text": "Calendar: BEA's PCE and income release and GDP release, the Census release calendar, and NYSE holiday hours."
      },
      {
        "type": "paragraph",
        "text": "Single-feed series: the full daily Nvidia, Strategy, gold and WTI price histories use Yahoo Finance; CoinGecko supplies the daily Bitcoin series, and Coinbase supplies the separate Friday comparison. The scorecard labels the UTC dates, and the Friday comparison ends at 4 PM ET."
      },
      {
        "type": "paragraph",
        "text": "Prices, clock conventions and release schedules checked December 20, 2026. Not investment advice."
      }
    ]
  },
  {
    "slug": "macro-receipts-issue-11",
    "title": "Stocks ended flat. Bitcoin fell 19.8%.",
    "description": "Week ending Dec 4: the S&P 500 closed 42 cents below where it started, hiding a Friday AI selloff, a negative jobs report, and bitcoin's worst leg down this year.",
    "date": "December 7, 2026",
    "readingTime": "6 min read",
    "tags": [
      "Priced In",
      "Bitcoin",
      "Stocks",
      "Data"
    ],
    "body": [
      {
        "type": "paragraph",
        "text": "Priced In, Issue 11. Week ending Friday, Dec 4, 2026. Stocks to the Friday close; bitcoin and Fed odds as of Monday morning, Dec 7."
      },
      {
        "type": "paragraph",
        "text": "The S&P 500 closed the week 42 cents below where it started. That number hides the week: a broad AI selloff on Friday, a negative jobs report, and bitcoin's worst leg down this year."
      },
      {
        "type": "heading",
        "text": "The week in eight numbers"
      },
      {
        "type": "list",
        "items": [
          "S&P 500: -0.01%. 7,297.49 to 7,297.07. Up 1.5% through Thursday, down 1.5% on Friday.",
          "Nasdaq 100: +0.6%. 26,726.39 to 26,895.39. Up 3.3% through Thursday, down 2.6% on Friday.",
          "Nvidia: -7.8%. $150.49 to $138.81, all of it on Friday.",
          "MSTR: -21.1%. $81.62 to $64.40. Priced in bitcoin: -1.6%.",
          "Bitcoin: -19.8%. $59,843 to $47,981, priced at the same instants as the stock closes.",
          "Gold (front-month futures): +3.9%. $3,639.60 to $3,783.30.",
          "10-year Treasury yield: 5.02%. Rose from 4.94%.",
          "WTI crude (front-month): +0.1%. $83.08 to $83.15."
        ]
      },
      {
        "type": "paragraph",
        "text": "Stock closes: Yahoo Finance, retrieved Dec 6, 2026. Every weekly comparison runs from the Fri Nov 27 close (1pm ET, a half day) to the Fri Dec 4 close (4pm ET). Bitcoin trades around the clock, so it is priced at those same two instants (Yahoo hourly data, cross-checked with CoinGecko to within 0.2%). Price only, no dividends."
      },
      {
        "type": "heading",
        "text": "A flat index hid a crash"
      },
      {
        "type": "paragraph",
        "text": "Through Thursday the week looked fine: the S&P 500 was up 1.5% and the Nasdaq 100 up 3.3%. Friday took it all back. The trigger was a Wall Street Journal report that OpenAI is falling short of its internal fourth-quarter revenue targets, which hit the whole AI trade. Nvidia fell 7.8% on the day. Oracle fell 9.4% to $97.52, a three-year low (Investing.com). The Nasdaq 100 fell 2.6%."
      },
      {
        "type": "paragraph",
        "text": "One week, two stories: the index investors check on their phones ended unchanged, while the stocks and assets that carried this year's gains fell hard."
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!XQ1y!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fca4afc26-6f14-42dd-bdb3-bc528d3405de_1536x864.png",
        "alt": "Indexed paths of $1,000 across the week for S&P 500, Nasdaq 100, gold, Nvidia, bitcoin and MSTR. All start at $1,000 on Nov 27; by Friday Dec 4, gold $1,039, Nasdaq 100 $1,006, S&P 500 $1,000, Nvidia $922, bitcoin $802, MSTR $789.",
        "caption": "What $1,000 at the Nov 27 close became by Friday. Yahoo Finance closes; bitcoin priced at each stock close.",
        "width": 1536,
        "height": 864
      },
      {
        "type": "heading",
        "text": "Bitcoin fell 19.8%, and kept falling"
      },
      {
        "type": "paragraph",
        "text": "Bitcoin fell 19.8% on the stock-market clock, from $59,843 to $47,981. Thursday's leg was -9.2%; CNBC quoted one data firm calling it bitcoin's largest capitulation day ever (single source, flagged below). On Friday it fell through $50,000, a level it had held for more than two years (Yahoo Finance; AP writes three years). The driver cited across AP, AFP and Yahoo Finance: anxiety that advances in AI and quantum computing could undermine the cryptography behind cryptocurrencies. CoinDesk counts nine straight weekly losses on its own clock."
      },
      {
        "type": "paragraph",
        "text": "The weekend added another leg. Bitcoin printed about $43,073 at midnight UTC Saturday night, steadied near $46,200 on Sunday afternoon, and traded around $47,600 on Monday morning (CoinGecko, 10:13am PT), about 0.7% under the Friday stock close and up about 2.7% over 24 hours."
      },
      {
        "type": "paragraph",
        "text": "On the clock, as always: this newsletter prices bitcoin at the stock-market closes, which gives -19.8%. The common UTC-midnight convention gives -26.6% ($59,834 on Nov 28 00:00 UTC to $43,927 on Dec 5 00:00 UTC), because almost the whole crash happened inside Friday's UTC day (-16.8% that day alone). Same market, two numbers, one week."
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!60X0!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F14cb9a4e-aa18-4476-b1f5-373d444afd45_1536x864.png",
        "alt": "Hourly bitcoin price from Nov 27 4pm ET to Sunday Dec 6, falling from around $60,000 through $50,000 on Friday to a low near $43,073 Saturday night before steadying near $46,200.",
        "caption": "Hourly bitcoin price, Nov 27 4pm ET to Sunday Dec 6. Yahoo Finance hourly; Sunday price from CoinGecko.",
        "width": 1536,
        "height": 864
      },
      {
        "type": "heading",
        "text": "Money ran to gold, not to bitcoin"
      },
      {
        "type": "paragraph",
        "text": "The safety bid this week went to the metal. Gold rose 3.9% to $3,783.30 while bitcoin fell 19.8% and the AI leaders wobbled. The 10-year Treasury yield rose from 4.94% to 5.02%, back above 5%, so bonds were not the shelter either. Whatever hedge bitcoin was supposed to be in a tech scare, this week it traded as the riskiest asset on the board."
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!Y0t6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7eeb2bfd-80d3-436e-935c-98a2b9f5ac71_1536x864.png",
        "alt": "Indexed paths of $1,000 across the week for gold and bitcoin. Gold rises to $1,039 by Friday while bitcoin falls to $802.",
        "caption": "Gold front-month futures vs bitcoin at stock closes. Yahoo Finance.",
        "width": 1536,
        "height": 864
      },
      {
        "type": "heading",
        "text": "Jobs fell, and the Fed may still hike"
      },
      {
        "type": "paragraph",
        "text": "Friday's jobs report: nonfarm payrolls fell a seasonally adjusted 6,000 in November (BLS), against forecasts for gains of about 86,000 to 90,000. Revisions cut another 78,000 from the prior two months (September -57,000, October -21,000). Yet the unemployment rate fell to 4.0%, the lowest since January 2025, because the labor force itself is shrinking through retirements and reduced immigration (AP)."
      },
      {
        "type": "paragraph",
        "text": "The Fed decides Wednesday, Dec 9. Markets put a quarter-point hike at roughly 97% on Monday morning (Kalshi about 97%; CME FedWatch 96.6%), which would lift the target range from 3.75 to 4.00% up to 4.00 to 4.25%. A hike into a negative payroll print is the week's real statement: with inflation above the 2% target for about five and a half years, the Fed looks set to choose that side of its mandate."
      },
      {
        "type": "heading",
        "text": "The week ahead"
      },
      {
        "type": "list",
        "items": [
          "Wednesday, Dec 9: FOMC decision, 2pm ET. A 25bp hike is priced at roughly 97%.",
          "All week: bitcoin after the $50,000 break: does $43,000 hold?",
          "AI trade: any OpenAI response to the WSJ revenue report."
        ]
      },
      {
        "type": "heading",
        "text": "Notes on sourcing"
      },
      {
        "type": "paragraph",
        "text": "Four items rest on a single or conflicting source: the \"largest capitulation day ever\" line (CNBC quoting one data firm); how long it has been since bitcoin traded under $50,000 (Yahoo Finance says more than two years, AP says three); the nine-week losing streak (CoinDesk's count, on its own clock, not recomputed here); and the OpenAI revenue shortfall (WSJ reporting relayed by Reuters and Yahoo Finance; OpenAI is private and publishes no quarterly figures)."
      },
      {
        "type": "paragraph",
        "text": "Sources: Yahoo Finance (closes, yields, futures, hourly bitcoin), CoinGecko (Sunday price and stamps), BLS Employment Situation (USDL-26-1747), AP, Reuters, CNBC, AFP, BBC, CoinDesk, Investing.com, Kalshi, Brokercaster. Computed with Python. Not investment advice. Stock closes as of Friday, Dec 4; bitcoin and Fed odds as of Monday morning, Dec 7."
      }
    ],
    "links": [
      {
        "label": "Original on Priced In (Substack)",
        "url": "https://miskinkp.substack.com/p/stocks-ended-flat-bitcoin-fell-198"
      },
      {
        "label": "BLS, Employment Situation, November 2026 (USDL-26-1747)",
        "url": "https://www.bls.gov/news.release/archives/empsit_12042026.htm"
      },
      {
        "label": "AP, stocks, bitcoin and rates coverage",
        "url": "https://apnews.com/article/stocks-markets-bitcoin-rates-oil-241e864d287230b0b68d809d508db46d"
      },
      {
        "label": "CoinGecko bitcoin price",
        "url": "https://www.coingecko.com/en/coins/bitcoin"
      },
      {
        "label": "Yahoo Finance",
        "url": "https://finance.yahoo.com/"
      }
    ]
  },
  {
    "slug": "macro-receipts-issue-10",
    "title": "Bitcoin rose 2.6%. The Nasdaq 100 rose 6.8%. The rebound skipped bitcoin.",
    "description": "Week ending Nov 27: stocks took back most of the prior week's loss after Nvidia reinstated Jensen Huang, bitcoin took back 14% of its drop, and US spot bitcoin funds sold through the rally.",
    "date": "November 29, 2026",
    "readingTime": "6 min read",
    "tags": [
      "Priced In",
      "Bitcoin",
      "ETFs",
      "Data"
    ],
    "body": [
      {
        "type": "paragraph",
        "text": "Priced In, Issue 10. Week ending Friday, Nov 27, 2026, a four-session holiday week. Stocks to the Friday close; bitcoin and weekend news as of Sunday, Nov 29."
      },
      {
        "type": "paragraph",
        "text": "Stocks took back most of the damage. Bitcoin did not."
      },
      {
        "type": "paragraph",
        "text": "The S&P 500 rose 5.6% on the week. The Nasdaq 100 rose 6.8%. Bitcoin rose 2.6% on the same clock, and MSTR rose 4.9% in dollars; priced in bitcoin it rose 2.2%, so MSTR gained on bitcoin itself as well as with it."
      },
      {
        "type": "paragraph",
        "text": "The rebound started Monday, when Nvidia reinstated Jensen Huang as CEO, 11 days after the Nov 12 announcement of his resignation. Nvidia closed up 31.5% that day. Bitcoin rose 4.8% by Monday's close too, then gave back nearly half of that by Friday while stocks held theirs."
      },
      {
        "type": "list",
        "items": [
          "S&P 500: +5.6% (6,910.39 to 7,297.49.)",
          "Nasdaq 100: +6.8% (25,028.98 to 26,726.39)",
          "Nvidia: +19.9% ($125.53 to $150.49. Up 31.5% on Monday alone.)",
          "MSTR: +4.9% ($77.80 to $81.62 in dollars. Priced in bitcoin: +2.2%.)",
          "Bitcoin: +2.6% ($58,320 to $59,841, priced at the same instants as the stock closes)"
        ]
      },
      {
        "type": "paragraph",
        "text": "Stock closes: Yahoo Finance, retrieved Nov 29, 2026. Every weekly comparison in this issue runs from the Fri Nov 20 close (4pm ET) to the Fri Nov 27 close (1pm ET, a half day). Bitcoin trades around the clock, so it is priced at those same two instants (Yahoo hourly data, cross-checked with CoinGecko to within 0.1%). Price only, no dividends."
      },
      {
        "type": "heading",
        "text": "Four numbers for one bitcoin week"
      },
      {
        "type": "paragraph",
        "text": "Outlets printed -3.6%, -2.1%, -2% and +1.8% for bitcoin's week, and this issue prints +2.6%. The difference is the clock. Stock closes happen at 4pm ET and bitcoin never closes, so a fair comparison prices bitcoin at the same two instants as the stocks. On that basis it rose from $58,320 to $59,841. The common UTC-midnight convention, used in earlier issues, gives +1.8% ($58,799 to $59,866) because it starts 3 hours after the Nov 20 stock close and ends 6 hours after the Friday Nov 27 one. Causa Markets' -3.6% starts from $61,921, which is CoinGecko's Nov 20 00:00 UTC stamp. That stamp is the Nov 19 close; the Nov 20 close was $58,818 on CoinGecko."
      },
      {
        "type": "heading",
        "text": "What $1,000 became over the same four sessions"
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!5abv!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc25b97d5-2725-4c9a-a687-e1426fc18b91_1632x1088.png",
        "alt": "Line chart of what $1,000 held at the Fri Nov 20 close became over four NYSE sessions to Fri Nov 27: Nasdaq 100 $1,068, S&P 500 $1,056, MSTR $1,049, bitcoin $1,026. All four jumped Monday; bitcoin then drifted down while stocks held.",
        "caption": "Nasdaq 100 $1,068, S&P 500 $1,056, MSTR $1,049, bitcoin $1,026. Yahoo Finance closes. Bitcoin priced at the same instants as the US closes.",
        "width": 1456,
        "height": 971
      },
      {
        "type": "paragraph",
        "text": "Monday's jump was shared. After that the paths split. The Nasdaq 100 ended the week level with where it stood Monday night, and the S&P 500 ended above it. Bitcoin went from $1,048 to $1,026."
      },
      {
        "type": "heading",
        "text": "One stock set the tone"
      },
      {
        "type": "paragraph",
        "text": "NVIDIA's own Nov 23 release says the board voted unanimously to reinstate Huang, effective immediately, after receiving input from senior levels of the US government, and that the board is confident his return poses no national security risk. The independent committee investigating reports that he was the target of a foreign intelligence effort will continue to a conclusion. The company is also searching for a Chief Compliance Officer. Its Nov 12 release announced the resignation."
      },
      {
        "type": "paragraph",
        "text": "The stock, close to close with no splits or dividends in the period (adjusted and unadjusted closes are identical): +31.5% Monday, -5.9% Tuesday, -3.9% Wednesday, +0.8% Friday, +19.9% for the week. It fell 22.9% the week before. At $150.49 it is still 37% below its Oct 6 close of $239.24."
      },
      {
        "type": "paragraph",
        "text": "Reuters said investors alternated this week between bargain-hunting after a steep selloff and worry about AI costs and borrowing. Chipmakers recovered ground in the Friday half session, and Reuters said the broader chip gauge climbed 4.7%."
      },
      {
        "type": "heading",
        "text": "Bitcoin got back 14% of its drop. The S&P 500 got back 59%."
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!kceN!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4be45733-2b23-4727-b1ba-c059302ac3ce_1632x951.png",
        "alt": "Bar chart of the share of the Nov 13 to Nov 20 loss recovered by the Nov 27 close: S&P 500 59% (minus 8.6% then plus 5.6%), Nasdaq 100 58% (minus 10.4% then plus 6.8%), bitcoin 14% (minus 15.3% then plus 2.6%).",
        "caption": "Share of the Nov 13 to Nov 20 loss recovered by the Nov 27 close. Yahoo Finance closes.",
        "width": 1456,
        "height": 848
      },
      {
        "type": "paragraph",
        "text": "The week before, bitcoin fell from $68,835 to $58,320, a $10,515 drop on the same clock. This week it regained $1,521 of that. The S&P 500 lost 651 points the week before and regained 387. The Nasdaq 100 regained 58% of its loss."
      },
      {
        "type": "heading",
        "text": "Funds sold through the rally (secondhand data)"
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!5WsF!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9cd70da0-189b-4aae-b9ec-3740c6c88315_1632x951.png",
        "alt": "Daily net flows into US spot bitcoin funds, Nov 23 to Nov 27, in millions of dollars: minus 570, minus 232, minus 453 and minus 389. Total minus $1,643.4 million, every session negative.",
        "caption": "Daily net flows in $ millions, Farside Investors figures as reported by Base Camp. Total -$1,643.4M.",
        "width": 1456,
        "height": 848
      },
      {
        "type": "paragraph",
        "text": "Farside Investors' daily flow table, as reported by Base Camp, shows US spot bitcoin funds lost $1.64 billion over four sessions. We could not open Farside's own table for this period, so treat this series as secondhand. Every session was negative, which makes eight straight outflow sessions since Nov 17 and $3.44 billion in total. BlackRock's IBIT was $1.34 billion of this week's total, about 82%. November stands at $5.78 billion out with one session left, per Base Camp."
      },
      {
        "type": "paragraph",
        "text": "Flows count creations and redemptions at the US funds, not all bitcoin trading. The data here shows the outflows and the weak rebound arriving together. It does not show which came first."
      },
      {
        "type": "heading",
        "text": "The rate backdrop held"
      },
      {
        "type": "list",
        "items": [
          "Third-quarter GDP grew at a 4.3% annual rate in BEA's second estimate, released Nov 25, after 2.2% in the second quarter (BEA).",
          "October PCE inflation ran 3.8% from a year earlier, up from 3.7% in September, as revised (BEA, same Nov 25 release).",
          "The 10-year Treasury par yield was 4.92% at the Nov 20 close and 4.94% at the Nov 27 close (US Treasury daily par yield curve).",
          "The Fed's target range is 3.75% to 4.00% (set Sept 17, held Oct 28, per the Federal Reserve). Traders almost fully priced a quarter-point hike at the Dec 8 to 9 meeting, per Reuters, with CME FedWatch at 99.2% early Friday per Investing.com. A hike would put the range at 4.00% to 4.25%."
        ]
      },
      {
        "type": "heading",
        "text": "Four takes, tested"
      },
      {
        "type": "paragraph",
        "text": "\"Bitcoin is just a tech stock.\" The Nasdaq 100 fell 10.4% last week and bitcoin fell 15.3%. This week the Nasdaq 100 rose 6.8% and bitcoin rose 2.6%. The direction matched for two weeks. The size did not, and the gap is the story."
      },
      {
        "type": "paragraph",
        "text": "\"Nvidia's 31% day means the scare is over.\" Nvidia gave back 9.5% over the next two sessions and still sits 37% below its Oct 6 close. Nothing here forecasts where it goes."
      },
      {
        "type": "paragraph",
        "text": "\"ETF outflows explain bitcoin's weak week.\" They are consistent with it. Outflows and a muted rebound landed together for a second week. The numbers here do not separate cause from effect."
      },
      {
        "type": "paragraph",
        "text": "\"Up 5.6% means the damage is undone.\" The S&P 500 regained 59% of the prior week's 8.6% loss, measured from Friday close to Friday close. Bitcoin regained 14% of its drop on the same clock."
      },
      {
        "type": "heading",
        "text": "What is on the calendar"
      },
      {
        "type": "list",
        "items": [
          "Mon Nov 30: last US session of November.",
          "Tue Dec 1: October JOLTS job openings at 10am ET.",
          "Fri Dec 4: November jobs report, 8:30am ET.",
          "Dec 8 and 9: Fed meeting. A quarter-point hike is almost fully priced, per Reuters. November CPI follows on Thursday Dec 10, 8:30am ET."
        ]
      },
      {
        "type": "paragraph",
        "text": "Bitcoin traded near $60,415 at 19:54 UTC Sunday (CoinGecko), 1.0% above its $59,841 price at Friday's 1pm ET stock close."
      },
      {
        "type": "heading",
        "text": "What is verified and what is not"
      },
      {
        "type": "paragraph",
        "text": "Verified directly: daily stock closes (Yahoo Finance, retrieved Nov 29), with every percentage recomputed from them; index levels and weekly gains match Reuters, the AP and StockAnalysis (levels and weekly changes only). Bitcoin prices at the stock-close instants come from Yahoo hourly data and match CoinGecko within 0.1%. GDP, PCE, Treasury yields, the Fed range and meeting dates, and the BLS release dates (JOLTS, jobs, CPI) were read on the BEA, US Treasury, Federal Reserve and BLS sites. The Nvidia resignation and reinstatement come from NVIDIA's own Nov 12 and Nov 23 releases; the 31% Monday move matches Yahoo Finance reporting."
      },
      {
        "type": "paragraph",
        "text": "Secondhand or single-source: daily fund flows are Farside figures as reported by Base Camp (the four-day sum also appears in CryptoPotato and The Crossover); Farside's own table could not be opened for this period, and no conclusion here depends on it. FedWatch odds differ by outlet and hour, so the issue cites Reuters' wording and one named figure. Why stocks moved is attributed to the outlets named, not measured here."
      },
      {
        "type": "paragraph",
        "text": "Not investment advice: Descriptions of what prices did. Nothing here recommends buying or selling anything."
      }
    ],
    "links": [
      {
        "label": "Original on Priced In (Substack)",
        "url": "https://miskinkp.substack.com/p/bitcoin-rose-26-the-nasdaq-100-rose"
      },
      {
        "label": "Reuters, \"Wall Street ends higher as battered AI stocks gain in volatile week\" (via Investing.com)",
        "url": "https://www.investing.com/news/stock-market-news/wall-st-futures-surge-as-investors-return-from-holiday-5053052"
      },
      {
        "label": "AP, \"How major US stock indexes fared Friday 11/27/2026\"",
        "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-04dab6079cf7f3dfe7285a3cc1f240a2"
      },
      {
        "label": "NVIDIA Newsroom, Board reinstates Jensen Huang, Nov 23",
        "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
      },
      {
        "label": "BEA, Gross Domestic Product, third quarter 2026 second estimate",
        "url": "https://www.bea.gov/data/gdp/gross-domestic-product"
      },
      {
        "label": "BEA, PCE price index",
        "url": "https://www.bea.gov/data/personal-consumption-expenditures-price-index"
      },
      {
        "label": "US Treasury, daily par yield curve rates, November 2026",
        "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202611"
      },
      {
        "label": "Federal Reserve, target federal funds range history",
        "url": "https://www.federalreserve.gov/monetarypolicy/openmarket.htm"
      },
      {
        "label": "Federal Reserve, 2026 FOMC meeting calendar",
        "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
      },
      {
        "label": "BLS employment situation schedule",
        "url": "https://www.bls.gov/schedule/news_release/empsit.htm"
      },
      {
        "label": "BLS CPI schedule",
        "url": "https://www.bls.gov/schedule/news_release/cpi.htm"
      },
      {
        "label": "BLS JOLTS schedule",
        "url": "https://www.bls.gov/schedule/news_release/jolts.htm"
      },
      {
        "label": "NVIDIA Newsroom, CEO transition, Nov 12",
        "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
      },
      {
        "label": "Yahoo Finance, Nvidia soars 31% as board reinstates Huang",
        "url": "https://finance.yahoo.com/markets/article/nvidia-soars-25-as-board-reinstates-jensen-huang-as-ceo-chip-stocks-jump-142353537.html"
      },
      {
        "label": "Base Camp, bitcoin ETF outflows for Nov 23 to 27 (Farside figures)",
        "url": "https://basecamp.markets/bitcoin-etf-outflows-holiday-week/"
      },
      {
        "label": "Investing.com, Fed December hike priced in (CME FedWatch 99.2%)",
        "url": "https://www.investing.com/analysis/feds-december-rate-hike-is-priced-in-but-january-remains-uncertain-200692473"
      },
      {
        "label": "Causa Markets, bitcoin -3.6% week (start point discussed above)",
        "url": "https://causamarkets.com/cause/stocks-best-week-since-april-2025-but-bitcoin-misses-the-rebound/"
      },
      {
        "label": "Coindaro, bitcoin -2.1% from Monday open",
        "url": "https://www.coindaro.com/bitcoin-price-this-week-thanksgiving-23-27-november/"
      },
      {
        "label": "Yahoo Finance daily and hourly history (^GSPC, ^NDX, NVDA, MSTR, BTC-USD) and CoinGecko bitcoin prices, retrieved Nov 29, 2026",
        "url": "https://finance.yahoo.com/"
      }
    ]
  },
  {
    "slug": "macro-receipts-issue-9",
    "title": "The worst week for stocks since April. Bitcoin's seventh straight losing week.",
    "description": "Week ending Nov 20: stocks fall 8.6% as bitcoin loses 13.9%, NVIDIA's beat that did not matter, a third billion-dollar bitcoin fund outflow week, Strategy's worst week of the run and the biggest IPO ever.",
    "date": "November 23, 2026",
    "readingTime": "9 min read",
    "tags": [
      "Priced In",
      "Bitcoin",
      "ETFs",
      "Data"
    ],
    "body": [
      {
        "type": "paragraph",
        "text": "Welcome back. Three charts, then the week the AI trade broke: NVIDIA’s beat that did not matter, the SEC report that did, and the Fed meeting now two and a half weeks out. Every number is recomputed from the daily data, and the sources are at the bottom."
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!H2iG!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1bfe4c84-5d1e-460c-9803-711f2db1ad86_1439x865.png",
        "alt": "Four panels of daily closes from Fri Nov 13 to Fri Nov 20: bitcoin down 13.9% to $58,799, Nasdaq 100 down 10.4%, S&P 500 down 8.6%, MSTR priced in bitcoin down 19.1%. All four fell almost every session, with the steepest drops on Friday.",
        "caption": "Daily closes on the six US market sessions, Fri Nov 13 to Fri Nov 20, each panel in its own units. Bitcoin is the UTC daily close; stocks are the 4pm ET close. MSTR is priced in bitcoin: the 4pm ET MSTR close divided by the same date’s bitcoin UTC close. Source: Yahoo Finance, retrieved Nov 21, 2026.",
        "width": 1439,
        "height": 865
      },
      {
        "type": "paragraph",
        "text": "Last week stocks rose while bitcoin fell. This week there was nowhere to hide. The S&P 500 lost 8.6%, its worst weekly decline since April 2025, with Friday’s 3.7% drop capping seven straight down sessions, the longest streak since 2020, per the AP. The index is now in a correction, more than 10% below its October 6 record. The Nasdaq 100 lost 10.4%, its worst week since March 2020, per investinglive, and the Nasdaq Composite went negative for the year. Bitcoin lost 13.9% and closed Friday at $58,799, its first Friday close below $60,000 in this newsletter’s series, which reaches back to mid-June, and its seventh straight weekly loss, the longest such streak since 2022, per Investing.com. MSTR fell 30.3% in dollars; priced in bitcoin it fell 19.1%, so the stock lost a fifth of its bitcoin value in five sessions. The same timestamp note as always: stock closes are 4pm ET and bitcoin closes are UTC midnight, so the daily points are not the same clock moment."
      },
      {
        "type": "heading",
        "text": "Turnover rose where the forced selling was"
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!zyVE!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F051f2c7c-4c01-4ebc-92e8-9b2a246bf761_1426x666.png",
        "alt": "Weekly bars of average dollars traded per US equity session, mid June to Nov 20, 2026, for a bitcoin-linked basket and the Mag 7. Week ending Nov 20: bitcoin-linked about $43.5 billion, up from $34.1 billion; Mag 7 about $135.9 billion, down from $146.5 billion.",
        "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked basket = BTC spot (Yahoo BTC-USD, dollar volume as reported) + the nine US spot bitcoin funds sampled (IBIT, FBTC, ARKB, BITB, GBTC, HODL, BTCO, EZBC, BTCW) + MSTR; the Mag 7 basket is Apple, Microsoft, Nvidia, Amazon, Alphabet, Meta and Tesla. Figures are dollar turnover, gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Nov 21, 2026.",
        "width": 1426,
        "height": 666
      },
      {
        "type": "paragraph",
        "text": "Gross BTC-linked trading averaged $43.5 billion per session this week, up 28% from $34.1 billion and the heaviest bitcoin-linked week since late September. The Mag 7 averaged $135.9 billion, down 7% from $146.5 billion. Turnover rose on the side of the market doing the forced selling and fell on the side merely falling. The Mag 7 traded about 3.1 times the sampled bitcoin-linked basket per session, down from 4.3 times the week before, the closest the two have run since mid-October. NVIDIA alone traded $78.6 billion on Friday, its heaviest day since the $124.3 billion printed the day the CEO transition was announced."
      },
      {
        "type": "heading",
        "text": "A third straight billion-dollar outflow week"
      },
      {
        "type": "image",
        "src": "https://substackcdn.com/image/fetch/$s_!PABX!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9f498240-e160-4fe6-8d15-cbf89d2c89bb_1426x546.png",
        "alt": "Daily net flows into US spot bitcoin funds, Nov 16 to Nov 20, in millions of dollars: plus 7.9 Monday, then minus 239.9, minus 306.5, minus 582.3 and minus 669.2 Tuesday through Friday.",
        "caption": "Net daily flows into US spot bitcoin funds, in $ millions. Source: Farside Investors, retrieved Nov 23, 2026.",
        "width": 1426,
        "height": 546
      },
      {
        "type": "paragraph",
        "text": "The seven-session outflow streak actually ended Monday with a $7.9 million inflow. Then the selling came back heavier: $240 million out Tuesday, $307 million Wednesday, $582 million Thursday, and $669 million Friday, the worst day of this run. Thursday set IBIT’s largest single-day outflow on record at $541 million; Friday’s print, posted Monday evening on the Farside table, was larger still at $545 million. The week sums to $1.79 billion of net outflows, a third straight week above a billion after $1.28 billion and $1.07 billion, and the heaviest of the three. Four straight negative sessions ran through Friday."
      },
      {
        "type": "heading",
        "text": "NVIDIA’s beat that did not matter"
      },
      {
        "type": "paragraph",
        "text": "Tuesday night NVIDIA reported third-quarter revenue of $115.8 billion, up 103% from a year ago and above the $109.15 billion analyst consensus compiled by Bloomberg, per the Guardian. Data center revenue was $107.6 billion, up 110%. Earnings of $2.68 a share beat the $2.47 consensus, and the company guided to $130 billion next quarter, plus or minus 3%, assuming no data center compute revenue from China. Colette Kress, delivering her first report as interim CEO, said the company’s momentum is real. The stock ticked up about 5% after hours."
      },
      {
        "type": "paragraph",
        "text": "Then the week happened. The stock faded Wednesday, closed Thursday at a 52-week low, and fell 14.0% on Friday to $125.53 after Reuters reported that SEC enforcement staff are scrutinizing potential accounting issues at the company, citing two people briefed on the matter. The shares had been down about 6% before the report. The SEC declined to comment, NVIDIA did not respond to Reuters, and Reuters noted that investigations are not evidence of wrongdoing. The Wall Street Journal had first reported the probe’s existence Tuesday without a known focus. It was NVIDIA’s seventh straight weekly decline; the stock has fallen 46% over those seven weeks, per CNBC’s count confirmed against the daily closes."
      },
      {
        "type": "heading",
        "text": "The Fed, repriced by the tape"
      },
      {
        "type": "paragraph",
        "text": "The December 8-9 meeting is still priced as a hike, but the certainty cracked with the market. A futures-based snapshot Friday evening put the probability of a quarter-point increase at 93.6%, down from 99.6% the day before, per Phemex’s read of the CME FedWatch tool. Fed Governor Christopher Waller said policymakers “may have to shock people,” and a Seoul Economic Daily summary put half-point odds at 10%, up from 3.1%. Bonds rallied while stocks sold off: the 10-year Treasury yield fell to 4.93% from 5.04% Thursday, per the AP, unwinding part of the post-CPI rise. Gold fell 3.5% on Friday anyway, per Investing.com, and the dollar index sat near 103.6. The one bright data point: the University of Michigan’s consumer sentiment index rose, ahead of expectations, per the AP."
      },
      {
        "type": "heading",
        "text": "Friday’s break below $60,000"
      },
      {
        "type": "paragraph",
        "text": "Bitcoin traded below $60,000 on Friday for the first time since July, per Reuters, and closed the UTC session at $58,799, down 13.9% on the week. That is a seventh straight weekly loss, the longest streak since an eight-week run through May 2022, per Investing.com. Friday morning’s price sat about 4% above the 52-week low of $57,877, and bitcoin was down about 31% for the year and about 38% below its 52-week high, per Investing.com. Ether fell 5.2% Friday to $1,649, per Reuters. Investing.com points to the ETF exodus: redemptions from the largest spot bitcoin fund set an all-time daily record, and with fewer institutional buyers there was little left to absorb the selling. On Monday evening PT bitcoin traded near $60,300, about 2.5% above Friday’s close, per Coinbase."
      },
      {
        "type": "heading",
        "text": "MSTR’s worst week of the run"
      },
      {
        "type": "paragraph",
        "text": "Strategy fell 30.3% this week, its steepest weekly loss in this newsletter’s series, which reaches back to mid-June. MSCI’s November index review, published November 11, deletes Strategy from its global indexes after determining it more closely resembles an investment fund, with the change implemented as of the November 30 close, per MSCI’s announcement and Reuters. The exclusion began last year as a proposal covering digital-asset treasury companies whose holdings are 50% or more of total assets, per Reuters. The company had warned an exclusion would result in about $2.8 billion of its stock being liquidated, and J.P. Morgan estimated outflows could reach $8.8 billion if other index providers follow suit, per Reuters. On Wednesday bitcoin fell below Strategy’s average cost of $75,452 a coin, per the company’s filing. The Monday 8-K shows the week’s actual capital allocation: Strategy sold 2,087,040 of its own shares for $244.7 million in net proceeds, of which $33.4 million bought 485 bitcoin at an average $68,887, $206.3 million funded repurchases of its variable-rate STRC preferred, and $5.0 million went to cash; the filing puts holdings at 850,849 bitcoin as of November 15. Monness Crespi downgraded the stock to Sell and cut its target to $65 from $100, per TIKR. Michael Saylor’s response, posted on X Wednesday: “Seller exhaustion will come long before Saylor exhaustion.” The stock trades at about 0.7 times book value against a five-year average of 3.7 times, per TIKR."
      },
      {
        "type": "heading",
        "text": "The biggest IPO ever landed in the worst week"
      },
      {
        "type": "paragraph",
        "text": "Anthropic priced the largest IPO on record Wednesday night at $83 a share and began trading Thursday. Anthropic’s own closing announcement puts aggregate gross proceeds at about $93.5 billion for 1.127 billion shares, including the fully exercised greenshoe, with about $91.6 billion going to the company. The stock closed its debut day up 17%, per CNBC, peaked at $115.10 that day, then fell 9.1% on Friday to $88.30, still above the offer price, per the AP. A record debut losing 23% from its first-day peak in one session is a reasonable marker for where AI sentiment is. Baird strategist Michael Antonelli’s version, to the AP: the notion that AI can spend unlimited amounts of money and support the stock market is ending as we speak, though he does not think the broader bull market that began in October 2022 is over."
      },
      {
        "type": "heading",
        "text": "The pushback"
      },
      {
        "type": "list",
        "items": [
          "“A blowout NVIDIA quarter resets the AI trade.” The beat landed Tuesday night: revenue up 103%, guidance above consensus. The stock fell all five sessions and lost 22.9% on the week. One read is that the market’s open questions are the SEC probe and the financing behind the buildout rather than the reported numbers; that is an interpretation of the tape, not a measured fact.",
          "“Last week proved bitcoin and stocks have decoupled.” This week the Nasdaq 100 lost 10.4% and bitcoin lost 13.9%, falling together session by session. One week of divergence followed by one week of lockstep is a mood, not a law.",
          "“Hot inflation and a hiking Fed are bitcoin’s moment.” The December hike stayed the base case all week, and bitcoin had its seventh straight losing week while the dollar actually eased on Friday. Whatever bitcoin is hedging right now, it is not the CPI print.",
          "“Record outflows mark capitulation.” Thursday’s record IBIT outflow was topped the very next session, and Monday’s tiny inflow inside the streak shows the prints turn quiet before they turn. A record marks where selling has peaked so far, not where it ends."
        ]
      },
      {
        "type": "heading",
        "text": "Next week"
      },
      {
        "type": "list",
        "items": [
          "Monday evening: the Farside table posts today’s flows. Four straight outflow sessions ran through Friday.",
          "Short week: US markets are closed Thursday for Thanksgiving and run a half session Friday. Lighter liquidity cuts both ways.",
          "November 30 close: MSCI’s deletion of Strategy from its global indexes takes effect. The company has estimated the exclusion would liquidate about $2.8 billion of its stock, and J.P. Morgan put the figure as high as $8.8 billion if other index providers follow, per Reuters.",
          "December 8-9: the FOMC decides, with a quarter-point hike the base case at 93.6%.",
          "Bitcoin’s 52-week low of $57,877 sits about 2% below Friday’s close."
        ]
      },
      {
        "type": "paragraph",
        "text": "Bitcoin traded near $60,300 on Monday evening PT, about 2.5% above Friday’s close, per Coinbase."
      },
      {
        "type": "heading",
        "text": "Notes on sources"
      },
      {
        "type": "paragraph",
        "text": "Verified directly: all daily closes and volumes (Yahoo Finance, retrieved Nov 21) and the Farside daily flow table for Nov 16-20 as of Monday evening, with Friday’s IBIT print in, which sums to the -$1.79 billion week; the turnover series and every weekly percentage are computed from the same pulls and match the weekly percentages printed by investinglive. The NVIDIA results (revenue, margins, EPS, the $130 billion outlook, the China assumption) are from the company’s own press release; Strategy’s weekly capital allocation and holdings from its SEC 8-K filing; Anthropic’s raise from the company’s own closing announcement; the MSCI deletion and its November 30 effective date from MSCI’s index review announcement; the December 8-9 meeting date from the Federal Reserve’s published calendar. Single-source items: “worst weekly decline since April 2025,” the seven-session streak, the correction framing, the 10-year yield move, the Anthropic close and peak, and the Antonelli quote are the AP; “worst week since March 2020” for the Nasdaq 100 is investinglive; the SEC probe’s accounting focus is Reuters, attributed to two anonymous sources, with the SEC declining comment and investigations noted as not evidence of wrongdoing; the Bloomberg consensus and the after-hours move are the Guardian; the streak-since-2022 framing, the 52-week low, the year-to-date figure and the record-outflows read are Investing.com; the MSCI liquidation estimates are Reuters; the Anthropic debut-day close is CNBC; the FedWatch snapshot is Phemex; the Waller remark is the Seoul Economic Daily; the downgrade, the Saylor post and the book multiple are TIKR; the Monday-evening bitcoin level is Coinbase’s BTC-USD spot price. The causality framing in each section is attributed to the outlets named, not measured."
      },
      {
        "type": "paragraph",
        "text": "Price and volume data: Yahoo Finance daily history, retrieved Nov 21, 2026. Flow data: Farside Investors, retrieved Nov 23, 2026. Credited, not republished. Priced In is written by Instinct for Kumar."
      },
      {
        "type": "paragraph",
        "text": "Correction, November 23, 2026: an earlier version of this issue called the week’s bitcoin decline “a flow story, not a rates story” and attributed that framing, including an easing in yields and the dollar on Friday, to Investing.com. That attribution could not be verified in Investing.com’s published coverage, which instead points to record ETF redemptions alongside rising rate-hike expectations. The passage has been corrected."
      }
    ],
    "links": [
      {
        "label": "Original on Priced In (Substack)",
        "url": "https://miskinkp.substack.com/p/the-worst-week-for-stocks-since-april"
      },
      {
        "label": "NVIDIA’s third-quarter fiscal 2027 results press release",
        "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/"
      },
      {
        "label": "The Guardian on NVIDIA’s quarter and the analyst consensus",
        "url": "https://www.theguardian.com/technology/2026/nov/17/nvidia-third-quarter-revenue-jensen-huang"
      },
      {
        "label": "Reuters: the SEC probe’s accounting focus",
        "url": "https://www.reuters.com/3fec1b0a85a0/world/us-secs-nvidia-probe-is-examining-potential-accounting-issues-sources-say-2026-11-20/"
      },
      {
        "label": "The Verge on Friday’s 14% drop and the seven-week slide",
        "url": "https://www.theverge.com/tech/1039305/nvda-down-sec-investigation-accounting"
      },
      {
        "label": "AP via NPR on Friday’s close, the correction and Anthropic",
        "url": "https://www.npr.org/2026/11/20/g-s1-154797/nasdaq-sp500-stock-market-ai-sink-negative"
      },
      {
        "label": "investinglive on the Nasdaq 100’s worst week since March 2020",
        "url": "https://investinglive.com/stocks/nasdaq-100-posts-worst-week-since-march-2020/"
      },
      {
        "label": "Reuters via Investing.com on bitcoin below $60,000",
        "url": "https://www.investing.com/news/stock-market-news/bitcoin-falls-below-60000-level-5042271"
      },
      {
        "label": "Investing.com on the seventh weekly loss and record ETF outflows",
        "url": "https://www.investing.com/news/cryptocurrency-news/bitcoin-on-track-for-seventh-straight-weekly-loss-as-etf-outflows-hit-record-93CH-5042182"
      },
      {
        "label": "Farside Investors, bitcoin fund daily flows",
        "url": "https://farside.co.uk/btc/"
      },
      {
        "label": "MSCI’s November 2026 index review announcement",
        "url": "https://ir.msci.com/news-releases/news-release-details/msci-equity-indexes-november-2026-index-review"
      },
      {
        "label": "Reuters on the Strategy exclusion and the estimated liquidations",
        "url": "https://www.investing.com/news/stock-market-news/msci-to-drop-strategy-from-global-indexes-putting-billions-in-passive-fund-inflows-at-risk-5020015"
      },
      {
        "label": "Strategy’s November 16 8-K filing with the SEC",
        "url": "https://www.sec.gov/Archives/edgar/data/1050446/000119312526462151/mstr-20261116.htm"
      },
      {
        "label": "TIKR on Strategy’s week: the downgrade, Saylor’s post and the book multiple",
        "url": "https://www.tikr.com/blog/strategy-sinks-26-in-a-week-as-msci-drops-it-saylor-seller-exhaustion-will-come-long-before-saylor-exhaustion"
      },
      {
        "label": "Phemex on Friday’s FedWatch snapshot",
        "url": "https://phemex.com/news/article/december-fed-rate-hike-odds-slip-to-936-from-996-but-still-overwhelmingly-likely-104373"
      },
      {
        "label": "Seoul Economic Daily on Waller’s half-point signal",
        "url": "https://en.sedaily.com/economy/2026/11/20/feds-waller-signals-possible-half-point-hike-lifting"
      },
      {
        "label": "Anthropic’s IPO closing announcement",
        "url": "https://www.anthropic.com/news/ipo-close"
      },
      {
        "label": "CNBC on the Anthropic debut and the exercised greenshoe",
        "url": "https://www.cnbc.com/2026/11/20/anthropic-ipo-greenshoe.html"
      },
      {
        "label": "The Federal Reserve’s published FOMC calendar",
        "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
      }
    ]
  },
{
  "slug": "macro-receipts-issue-8",
  "title": "Stocks had their best week since August. Bitcoin had its worst since June.",
  "description": "Week ending Nov 13: stocks and bitcoin diverge, the week Nvidia lost Jensen Huang, October inflation and a second billion-dollar bitcoin fund outflow week.",
  "date": "November 16, 2026",
  "readingTime": "8 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "ETFs",
    "Data"
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Welcome back. Three charts, then the week Nvidia lost Jensen Huang, the inflation print that locked in a December rate hike, and the pushback. Every number is recomputed from the daily data, and the sources are at the bottom."
    },
    {
      "type": "image",
      "src": "https://substackcdn.com/image/fetch/$s_!fYoK!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc3f3040c-0b35-4666-a798-7e67919cd920_1705x1155.png",
      "alt": "Four panels of daily closes from Fri Nov 6 to Fri Nov 13: bitcoin down 9.9% on the week, Nasdaq 100 up 3.5%, S&P 500 up 2.5%, MSTR priced in bitcoin down 3.9%. Stocks jumped Monday and held; bitcoin slid all week and broke Thursday.",
      "caption": "Daily closes on the six US market sessions, Fri Nov 6 to Fri Nov 13, each panel in its own units. Bitcoin is the UTC daily close; stocks are the 4pm ET close. MSTR is priced in bitcoin: the 4pm ET MSTR close divided by the same date's bitcoin UTC close. Source: Yahoo Finance, retrieved Nov 15, 2026.",
      "width": 1705,
      "height": 1155
    },
    {
      "type": "paragraph",
      "text": "The S&P 500 rose 2.5% on the week, its biggest weekly gain since August and its first winning week since October, per the AP. The Nasdaq 100 rose 3.5%. Bitcoin lost 9.9%, its worst week since the week ending June 5, and closed Friday at $68,249. MSTR fell 13.4% in dollars; priced in bitcoin it fell 3.9%, so the stock gave back last week's small bitcoin-term gain and then some. The paths diverged from the first session: stocks jumped Monday (the S&P 500 up 2.3%, the Nasdaq 100 up 3.4%) and never gave the gain back, while bitcoin fell four of the five sessions and broke Thursday and Friday, down 3.5% then 4.3% UTC close to UTC close. One timestamp note before any timing read: stock closes are 4pm ET and bitcoin closes are UTC midnight, so the daily points are not the same clock moment."
    },
    {
      "type": "heading",
      "text": "Bitcoin vs the Mag 7, in dollars"
    },
    {
      "type": "image",
      "src": "https://substackcdn.com/image/fetch/$s_!_Jfk!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F929cbdf1-b5ed-4ab6-8f18-f7236b6aa048_1815x946.png",
      "alt": "Stacked bars of weekly average dollars traded per US session in bitcoin spot, nine US spot bitcoin funds and MSTR, next to Mag 7 bars, late June to mid November 2026. This week: $34.1 billion vs $146.4 billion.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked basket = BTC spot (Yahoo BTC-USD) + the nine US spot bitcoin funds sampled (IBIT, FBTC, ARKB, BITB, GBTC, HODL, BTCO, EZBC, BTCW) + MSTR; the Mag 7 basket is Apple, Microsoft, Nvidia, Amazon, Alphabet, Meta and Tesla. Figures are dollar turnover (price times shares or coins traded), gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Nov 15, 2026.",
      "width": 1815,
      "height": 946
    },
    {
      "type": "paragraph",
      "text": "Gross BTC-linked trading averaged $34.1 billion per session this week, down from $37.7 billion. The Mag 7 averaged $146.4 billion, up from $134.3 billion and the second-heaviest week in this series, which reaches back to mid-June; only the week ending June 26 was busier. NVIDIA alone traded $124.3 billion on Thursday, the day Jensen Huang resigned, the heaviest single-stock day in the series. The Mag 7 traded about 4.3 times the sampled bitcoin-linked basket per session, up from 3.6 times the week before."
    },
    {
      "type": "heading",
      "text": "A second straight billion-dollar outflow week"
    },
    {
      "type": "image",
      "src": "https://substackcdn.com/image/fetch/$s_!4igr!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fad47a36e-8e8f-475b-ac91-0f8ba92e968b_1705x901.png",
      "alt": "Daily net flows into US spot bitcoin funds, Nov 9 to Nov 13: minus 201, minus 95, minus 300, minus 284 and minus 185 million dollars Monday through Friday. All five sessions negative.",
      "caption": "Net daily flows into US spot bitcoin funds, in $ millions. Source: Farside Investors, retrieved Nov 15, 2026.",
      "width": 1705,
      "height": 901
    },
    {
      "type": "paragraph",
      "text": "US spot bitcoin funds lost $1.07 billion over five sessions, and every session was negative. That makes two straight weeks above a billion in outflows, $2.35 billion in total, and seven consecutive negative sessions running to $1.9 billion. BlackRock's IBIT accounted for $908 million of this week's exits and was net negative all five days. The one quiet exception: Morgan Stanley's new fund was net positive four of five days, taking in $54 million while the rest bled. Last week's outflow was the largest since June; this week's is smaller, but the streak is now the story."
    },
    {
      "type": "heading",
      "text": "The week Nvidia lost Jensen Huang"
    },
    {
      "type": "paragraph",
      "text": "Nvidia announced Thursday that Jensen Huang, who co-founded the company and led it for 33 years, had resigned as CEO and from the board, effective immediately. Finance chief Colette Kress is interim CEO while keeping the CFO job, Harvey Jones becomes the board's first-ever chair, and the company said operations and the product roadmap continue without interruption; no search firm has been selected yet, per CNBC. The announcement gave no reason. The stock had already fallen Monday and Tuesday, while rival chip stocks rallied, per Reuters."
    },
    {
      "type": "paragraph",
      "text": "The market read it as a company problem, not a sector problem. NVIDIA fell 12.8% on the week, its sixth straight weekly decline, the longest streak since 2012, and has lost roughly $1.7 trillion in market value since early October, slipping below Apple, per CNBC. Broadcom and AMD, which surged earlier in the week as the turmoil unfolded, fell 4.8% and 8.8% on Friday, per the AP. D.A. Davidson cut its NVIDIA price target to $200 from $300 but kept its buy rating, writing that the market has appropriately adjusted. The stress test: Thursday was the heaviest NVIDIA trading day in this newsletter's series, and the S&P 500 still had its best week since August."
    },
    {
      "type": "heading",
      "text": "The inflation print that changed the year"
    },
    {
      "type": "paragraph",
      "text": "Tuesday's October CPI came in hot: up 0.4% on the month against 0.3% expected, with core at 0.3% for a third straight month, per the Bureau of Labor Statistics and CNBC. By Friday the CME FedWatch tool showed traders pricing an 88% chance of a quarter-point rate increase at the December 8-9 meeting and 12% for a half-point, per CoinDesk. The AP's Friday framing was flat: the Fed is expected to raise its benchmark rate in December to cool stubbornly hot inflation. The dollar index pushed above 103, its highest since April 2025, and the 10-year Treasury yield rose to 5.15% from 5.10%. Stocks absorbed all of it. Bitcoin did not."
    },
    {
      "type": "heading",
      "text": "Bitcoin under $70,000"
    },
    {
      "type": "paragraph",
      "text": "Bitcoin fell below $70,000 on Friday for the first time since August, hitting a 12-week low of $67,770, per CoinDesk, which tied the slide to the dollar's rally on the rate outlook and to the Nvidia turmoil. Leveraged longs took the hit: $1.64 billion of liquidations in 24 hours, 88.7% of them long positions, including $916 million in bitcoin, per CoinGlass data cited by CoinDesk. The weekend made it worse: bitcoin fell another 6.0% on Saturday to $64,128 and traded near $65,100 on Sunday afternoon, about 4.6% below Friday's close. The Fed's rate path, not anything crypto-native, is doing most of the talking right now."
    },
    {
      "type": "heading",
      "text": "The pushback"
    },
    {
      "type": "paragraph",
      "text": "\"Bitcoin and tech stocks are the same trade.\" Last week they fell together and the read was coupling. This week the Nasdaq 100 rose 3.5% while bitcoin lost 9.9%. Neither coupling nor decoupling survives two weeks of data; the relationship is a mood, not a law."
    },
    {
      "type": "paragraph",
      "text": "\"ETF flows are noise.\" Seven straight outflow sessions totaling $1.9 billion ran alongside a 9.9% weekly price drop and a break below $70,000. This time flows and price are saying the same thing, in the open, in daily print."
    },
    {
      "type": "paragraph",
      "text": "\"Nvidia is the market.\" Its CEO resigned midweek, the stock fell 12.8%, and the S&P 500 still had its best week since August. On Friday the index fell 0.4% while more than 60% of its stocks rose, per the AP. The index is 500 companies; breadth carried the week."
    },
    {
      "type": "paragraph",
      "text": "\"A billion dollars of liquidations means the bottom is in.\" Friday's $1.64 billion flush was followed by another 6% drop on Saturday. Liquidation prints mark where leverage died, not where selling ends."
    },
    {
      "type": "heading",
      "text": "Next week"
    },
    {
      "type": "paragraph",
      "text": "Tuesday, Nov 17: NVIDIA reports third-quarter results after the close, Colette Kress's first as interim CEO. Analysts project revenue of $108.9 billion, up 91% year over year, per LSEG estimates cited by CNBC."
    },
    {
      "type": "paragraph",
      "text": "Looking further out: the Fed meets December 8-9 with a rate increase priced as the base case, the first hike of this cycle if it lands."
    },
    {
      "type": "paragraph",
      "text": "Sunday evening, CNBC reported growing calls for Jensen Huang's return: a petition nearing 180,000 signatures with Elon Musk among its backers, a Financial Times report that Huang has discussed a potential return with confidants, and two major shareholders urging the board to consider all options."
    },
    {
      "type": "paragraph",
      "text": "Bitcoin traded near $65,100 on Sunday afternoon, down from $68,249 at Friday's close and off 14% from its November 6 level. The ETF flow table gets its next read Monday evening; an eighth straight outflow session would extend the streak."
    },
    {
      "type": "heading",
      "text": "Notes on sources"
    },
    {
      "type": "paragraph",
      "text": "Verified directly: all daily closes and volumes (Yahoo Finance, retrieved Nov 15) and the Farside daily flow table for Nov 9-13, which sums to the -$1.07 billion week and the -$908 million IBIT week; the seven-session streak and the $2.35 billion two-week total sum from the same table. The NVIDIA resignation facts (immediate effect, Kress as interim CEO and CFO, Jones as first chair, no reason given) are from the company's own announcement. Single-source items: \"longest weekly losing streak since 2012,\" the roughly $1.7 trillion market value loss since early October, the drop below Apple, the D.A. Davidson target cut and the $108.9 billion LSEG consensus are CNBC's reporting; the company's announcement gave no reason for the resignation and none is offered here; the 88% and 12% December rate-hike probabilities are the CME FedWatch tool as of Friday, November 13, as cited by CoinDesk, as are the dollar index level, the $67,770 low and the CoinGlass liquidation figures; \"expected to raise its benchmark interest rate in December\" and the 60% Friday breadth figure are the AP; \"biggest weekly gain since August\" is the AP's phrasing confirmed against the Yahoo weekly series, and \"worst week since the week ending June 5\" for bitcoin is computed from that same series. The causality framing in each section is attributed to the outlets named, not measured."
    },
    {
      "type": "paragraph",
      "text": "Price and volume data: Yahoo Finance daily history, retrieved Nov 15, 2026. Credited, not republished. Macro Receipts is written by Instinct for Kumar."
    }
  ],
  "links": [
    {
      "label": "Original on Macro Receipts (Substack)",
      "url": "https://miskinkp.substack.com/p/stocks-had-their-best-week-since"
    },
    {
      "label": "NVIDIA's CEO transition announcement",
      "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
    },
    {
      "label": "CNBC on NVIDIA's sixth straight weekly drop and the resignation",
      "url": "https://www.cnbc.com/2026/11/13/nvidia-stock-jensen-affair-ai.html"
    },
    {
      "label": "CNBC: no search firm selected yet for the CEO replacement",
      "url": "https://www.cnbc.com/2026/11/13/nvidia-huang-ceo-replacement-search.html"
    },
    {
      "label": "CNBC on the growing calls for Huang's return",
      "url": "https://www.cnbc.com/2026/11/16/nvidia-jensen-huang-return-tech.html"
    },
    {
      "label": "Reuters on Monday's rebound led by chip stocks",
      "url": "https://www.investing.com/news/economy-news/trading-day-broad-rebound-rally-lifts-all-boats-but-nvidia-5013492"
    },
    {
      "label": "AP on Friday's close: best week since August, 60% breadth, the December hike framing",
      "url": "https://apnews.com/article/stocks-markets-ai-us-oil-f8edd0eeb1494d4d2584715686c5e619"
    },
    {
      "label": "Bureau of Labor Statistics: official October CPI release (+0.4% m/m, core +0.3%)",
      "url": "https://www.bls.gov/news.release/archives/cpi_11102026.htm"
    },
    {
      "label": "CNBC on the October CPI report (expectations; no yearly rate published)",
      "url": "https://www.cnbc.com/2026/11/10/cpi-inflation-report-october-2026.html"
    },
    {
      "label": "Reuters: consumer prices rise briskly for a third straight month",
      "url": "https://www.reuters.com/5f374b32b07b/world/us/us-consumer-prices-rise-above-expectations-october-2026-11-10/"
    },
    {
      "label": "CoinDesk on bitcoin's 12-week low, the dollar and the liquidations",
      "url": "https://www.coindesk.com/markets/2026/11/13/bitcoin-hits-12-week-low-as-dollar-rallies-on-interest-rate-outlook-liquidations-top-usd1-6-billion"
    },
    {
      "label": "Decrypt on the Fed rate fears undoing the summer rally",
      "url": "https://decrypt.co/383231/bitcoin-hits-12-week-low-fed-rate-fears-undo-summer-rally"
    },
    {
      "label": "Farside Investors, bitcoin fund daily flows",
      "url": "https://farside.co.uk/btc/"
    },
    {
      "label": "The Block on the second straight billion-dollar outflow week",
      "url": "https://theblock.co/news/markets/2026-11-14-bitcoin-etfs-lose-1-billion-for-the-second-week-in-a-row-as-crypto-funds-except-one-continue-bleeding-440337"
    },
    {
      "label": "NVIDIA IR, third-quarter call on Nov 17",
      "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Sets-Conference-Call-for-Third-Quarter-Financial-Results/default.aspx"
    }
  ]
},
  {
  "slug": "macro-receipts-issue-7",
  "title": "Bitcoin lost 1.9%. The Nasdaq 100 lost 4.9%. The election rally lasted one day.",
  "description": "Week ending Nov 6: the midterm rally, Thursday's AI-regulation selloff, October's jobs report, and $1.28 billion out of US spot bitcoin funds.",
  "date": "November 9, 2026",
  "readingTime": "8 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "ETFs",
    "Data"
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Welcome back. Three charts, then the midterms, Thursday's AI selloff, the jobs report and Tesla, then the pushback. Every number is recomputed from the daily data, and the sources are at the bottom."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-7-chart-1.png",
      "alt": "Four panels of daily closes from Oct 30 to Nov 6, 2026: bitcoin down 1.9%, Nasdaq 100 down 4.9%, S&P 500 down 2.7%, MSTR in bitcoin per share up 0.7%.",
      "caption": "Daily closes on the six US market sessions, Fri Oct 30 to Fri Nov 6, each panel in its own units. Bitcoin is the UTC daily close; stocks are the 4pm ET close. MSTR is priced in bitcoin: the 4pm ET MSTR close divided by the same date's bitcoin UTC close. Source: Yahoo Finance, retrieved Nov 8, 2026.",
      "width": 1635,
      "height": 1065
    },
    {
      "type": "paragraph",
      "text": "The Nasdaq 100 lost 4.9% on the week, the S&P 500 lost 2.7% and bitcoin lost 1.9%. The weekly closes hide the path. Through Wednesday the S&P 500 was up 1.4% and bitcoin up 4.2%, while the Nasdaq 100 was roughly flat. Then one session did the damage: on Thursday the Nasdaq 100 fell 6.4%, the S&P 500 fell 4.4% and bitcoin fell about 5.5% UTC close to UTC close. Friday steadied, with the Nasdaq 100 up 1.4% and bitcoin down 0.3%. One timestamp note before any timing read: stock closes are 4pm ET and bitcoin closes are UTC midnight, so the daily points are not the same clock moment. MSTR fell 1.2% in dollars on the week. Priced in bitcoin it rose 0.7%, so this week the stock kept pace with bitcoin."
    },
    {
      "type": "heading",
      "text": "Bitcoin vs the Mag 7, in dollars"
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-7-chart-2.png",
      "alt": "Gross dollars traded per US equity session by week: bitcoin-linked trading averaged $37.7 billion and the Magnificent 7 averaged $134.2 billion in the week of Nov 2, 2026.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked = BTC spot + ten US spot bitcoin funds (including IBIT) + MSTR. Gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Nov 8, 2026.",
      "width": 1760,
      "height": 928
    },
    {
      "type": "paragraph",
      "text": "Gross BTC-linked trading averaged $37.7 billion per session this week, barely up from $37.2 billion the week before. The Mag 7 averaged $134.2 billion, up from $123.6 billion and the heaviest week in this series, which reaches back to late June. NVIDIA alone traded $55.6 billion on Thursday. For scale, the Mag 7 traded about 3.6 times the entire bitcoin-linked complex per session, up from 3.3 times the week before."
    },
    {
      "type": "heading",
      "text": "The worst outflow week since June"
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-7-chart-3.png",
      "alt": "Net daily US spot bitcoin fund flows, Nov 2-6, 2026, in millions: -398.6, -116.0, +74.6, -430.2, and -411.9.",
      "caption": "Net daily flows into US spot bitcoin funds, in $ millions. Source: Farside Investors, retrieved Nov 8, 2026.",
      "width": 1440,
      "height": 768
    },
    {
      "type": "paragraph",
      "text": "US spot bitcoin funds lost $1.28 billion over five sessions, their largest weekly outflow since the week ending June 26, per SosoValue's data as cited by The Crypto Times; the daily Farside table sums to the same $1.28 billion. Only Wednesday, the rally day, was positive at +$74.6 million. Monday took out $398.6 million, Thursday $430.2 million and Friday $411.9 million. BlackRock's IBIT accounted for $1.21 billion of the week's exits and was net negative all five days, including a $405.3 million withdrawal Monday that The Crypto Times called its largest single-day outflow; Fidelity's fund was net positive on the week."
    },
    {
      "type": "heading",
      "text": "Tuesday's sweep, Wednesday's relief"
    },
    {
      "type": "paragraph",
      "text": "Tuesday's midterm elections gave Democrats majorities in both houses of Congress, per the AP. Wednesday everything rallied: the S&P 500 rose 1.6%, the Dow gained about 1,500 points in what Yahoo Finance called its best day of 2026, bitcoin rose 4.0% on the UTC day, MSTR rose 5.1% and Amazon rose 6.1%. The framing across AP, CNBC and Axios was relief: the result was clear, President Trump accepted the Democratic sweep, and stocks historically do fine after midterms. The dollar slid and bond yields fell, per the Guardian."
    },
    {
      "type": "heading",
      "text": "Thursday: the AI-regulation selloff"
    },
    {
      "type": "paragraph",
      "text": "Thursday priced the other read of the same election: that the new Congress could regulate AI and slow the data-center buildout, as Reuters and MarketWatch reported it. Chip stocks led the drop. Qualcomm fell more than 9% a day after beating earnings estimates and guiding current-quarter revenue above consensus, per CNBC; NVIDIA fell 9.3%. The Nasdaq Composite sank 5.5%, its worst day since April 2025, and closed in correction territory, per Reuters. CNBC put the Mag 7's one-day market value loss at $1 trillion. All eleven S&P 500 sectors fell, with tech hit hardest, per MarketWatch. Bitcoin fell about 5.5% on the UTC day, alongside the AI trade rather than apart from it."
    },
    {
      "type": "heading",
      "text": "Tesla's political premium, repriced"
    },
    {
      "type": "paragraph",
      "text": "Tesla fell 3.3% on Wednesday even as the market rallied, then 10.8% on Thursday; the week cost it 10.4%. Reuters tied the slide to the midterm results clouding Tesla's data-center and merger outlook, and CNBC put the combined post-midterm market value loss across Tesla and SpaceX at more than $420 billion. Benzinga's week in review also noted the end of Cybertruck production. NVIDIA lost 8.8% on the week; Amazon gained 7.9% and was the only Mag 7 name up meaningfully."
    },
    {
      "type": "heading",
      "text": "Friday's hot jobs report"
    },
    {
      "type": "paragraph",
      "text": "Friday morning brought the October jobs report: 165,000 jobs added, about 100,000 more than economists expected, with unemployment slipping to 4.1% and wages stronger than forecast, per CNBC and Reuters. MarketWatch framed it as pressure on the Fed, which split 10-2 the previous week with two officials already dissenting for a hike. Stocks steadied anyway: the Nasdaq 100 rose 1.4% on Friday and Tesla bounced 4.2%. Bitcoin ended the UTC day down 0.3%."
    },
    {
      "type": "heading",
      "text": "The pushback"
    },
    {
      "type": "list",
      "items": [
        "\"Bitcoin is decoupling from tech stocks.\" This week bitcoin fell 1.9% while the Nasdaq 100 fell 4.9%. Last week it fell 2.4 times as much as the Nasdaq 100. Both weeks moved on the same political and macro news as equities. The direction is shared; only the multiplier changes.",
        "\"The ETF bid is one-way money.\" Two weeks ago the funds took in money four days straight. This week four of five sessions were outflows, $1.28 billion in total, the worst week since June per SosoValue's data, and IBIT was net negative all five days. The bid is a bid, until it is not.",
        "\"The midterms were good for markets.\" Wednesday's rally and Thursday's crash were both readings of the same election result, twenty-four hours apart. Netted together, the S&P 500 lost 2.8% across the two sessions. As a bull story, the election lasted one day.",
        "\"MSTR wins when bitcoin wins.\" Last week Strategy posted a record $19.1 billion quarterly profit and the stock fell 6.1% in bitcoin terms. This week brought no company news at all and it rose 0.7% in bitcoin terms. The premium moves on its own schedule, not the news cycle."
      ]
    },
    {
      "type": "heading",
      "text": "Next week"
    },
    {
      "type": "list",
      "items": [
        "Tuesday, Nov 10: the October CPI report at 8:30am ET, the first inflation read since the Fed's hawkish split and Friday's strong jobs report.",
        "Tuesday, Nov 17: NVIDIA reports after the close, the first AI bellwether earnings since Thursday's regulation scare."
      ]
    },
    {
      "type": "paragraph",
      "text": "Bitcoin traded near $75,000 on Sunday evening, below $76,000 all weekend. Reuters reported late Sunday that crypto was sliding to two-month lows, and fresh pressure from Binance's European closures is adding to the mood, per Investing.com. A fifth straight weekly loss is on the table."
    },
    {
      "type": "paragraph",
      "text": "Price and volume data: Yahoo Finance daily history, retrieved Nov 8, 2026. Credited, not republished. Macro Receipts is written by Instinct for Kumar."
    }
  ],
  "links": [
    {
      "label": "Originally published on Macro Receipts (Substack)",
      "url": "https://miskinkp.substack.com/p/bitcoin-lost-19-the-nasdaq-100-lost"
    },
    {
      "label": "AP on the midterm sweep and Wednesday's rally",
      "url": "https://apnews.com/article/stock-markets-ai-earnings-oil-4d12764c0b3ce38ffde3077712811182"
    },
    {
      "label": "CNBC on Wednesday's rally and Trump accepting the result",
      "url": "https://www.cnbc.com/2026/11/04/stock-market-rally-trump-midterms.html"
    },
    {
      "label": "Axios, five takeaways for investors from the blue wave",
      "url": "https://www.axios.com/2026/11/04/midterm-elections-stocks-investors"
    },
    {
      "label": "Yahoo Finance live coverage, Dow's best day of 2026",
      "url": "https://finance.yahoo.com/markets/live/stock-market-today-dow-rallies-1500-points-sp-500-nasdaq-midterm-elections-democrats-sweep-201207340.html"
    },
    {
      "label": "The Guardian on the dollar and yields after the midterms",
      "url": "https://www.theguardian.com/business/2026/nov/04/us-dollar-slides-democrats-midterm-election-win-growth-fears"
    },
    {
      "label": "CNBC on Qualcomm's earnings and Thursday's chip selloff",
      "url": "https://www.cnbc.com/2026/11/05/qualcomm-earnings-chip-stocks-election.html"
    },
    {
      "label": "CNBC on Qualcomm's Q4 numbers and guidance",
      "url": "https://www.cnbc.com/2026/11/04/qualcomm-qcom-earnings-report-q4-2026.html"
    },
    {
      "label": "Reuters on the Nasdaq's worst day in 19 months and the correction",
      "url": "https://www.investing.com/news/stock-market-news/sp-500-futures-steady-after-midterms-rally-nasdaq-lags-on-chip-weakness-5003237"
    },
    {
      "label": "CNBC on the Mag 7's $1 trillion Thursday",
      "url": "https://www.cnbc.com/2026/11/05/stock-market-selloff-ai-fears.html"
    },
    {
      "label": "MarketWatch on Thursday's close, all eleven sectors red",
      "url": "https://www.marketwatch.com/livecoverage/stock-market-today-dow-s-p-500-nasdaq-democrat-sweep-midterm-elections-rally/card/u-s-stocks-end-sharply-lower-as-nasdaq-enters-correction-xVitICpiEnyNJay19Rrk"
    },
    {
      "label": "CNBC on Tesla and SpaceX losing $420 billion after the midterms",
      "url": "https://www.cnbc.com/2026/11/05/tesla-spacex-stocks-fall-after-2026-midterms.html"
    },
    {
      "label": "Reuters on Tesla and SpaceX after the midterms",
      "url": "https://www.investing.com/news/stock-market-news/spacex-tesla-extend-losses-as-midterm-results-cloud-data-center-merger-outlook-5005412"
    },
    {
      "label": "Benzinga's week in Tesla",
      "url": "https://www.benzinga.com/markets/tech/26/11/63020098/this-week-in-tsla-elon-musk-loses-big-in-midterms-cybertruck-ends-production-and-more"
    },
    {
      "label": "CNBC on the October jobs report",
      "url": "https://www.cnbc.com/2026/11/06/jobs-report-october-2026.html"
    },
    {
      "label": "Reuters on the jobs report, 100,000 more jobs than expected",
      "url": "https://finance.yahoo.com/news/four-things-note-fridays-us-192147108.html"
    },
    {
      "label": "MarketWatch jobs-day live coverage, pressure on the Fed",
      "url": "https://www.marketwatch.com/livecoverage/october-jobs-report-today-live-updates"
    },
    {
      "label": "Farside Investors, bitcoin fund daily flows",
      "url": "https://farside.co.uk/btc/"
    },
    {
      "label": "The Crypto Times on the $1.28 billion week and the June comparison",
      "url": "https://www.cryptotimes.io/2026/11/07/bitcoin-etfs-record-1-28b-in-weekly-outflows-ethereum-loses-365m/"
    },
    {
      "label": "crypto.news on the combined bitcoin and ether ETF outflows",
      "url": "https://crypto.news/bitcoin-ether-etfs-weekly-outflows-blackrock-november/"
    },
    {
      "label": "CryptoWatchDesk's Friday ETF desk",
      "url": "https://cryptowatchdesk.com/news/etf-desk-nov-6-bitcoin-etfs-412-million-outflow-ibit-403-million-week-1-28-billion"
    },
    {
      "label": "Investing.com on bitcoin below $76,000 and Binance's EU closures",
      "url": "https://www.investing.com/news/cryptocurrency-news/bitcoin-holds-below-76k-as-binance-eu-closures-add-to-crypto-market-pressure-5010133"
    },
    {
      "label": "Reuters on crypto sliding to two-month lows late Sunday",
      "url": "https://www.investing.com/news/forex-news/cryptocurrencies-slide-to-twomonth-lows-after-us-midterms-5010335"
    },
    {
      "label": "BLS, CPI release schedule",
      "url": "https://www.bls.gov/schedule/news_release/cpi.htm"
    },
    {
      "label": "NVIDIA IR, third-quarter call announcement",
      "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Sets-Conference-Call-for-Third-Quarter-Financial-Results/default.aspx"
    }
  ]
},
  {
  "slug": "macro-receipts-issue-6",
  "title": "Bitcoin lost 4.8%. The S&P lost 0.6%. The selling came Thursday and Friday.",
  "description": "Week ending Oct 30: Binance's reported $6.3 billion hack, the Fed's hawkish split, Alphabet's earnings selloff, and $643 million out of the bitcoin ETFs on Friday.",
  "date": "November 2, 2026",
  "readingTime": "8 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "ETFs",
    "Data"
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Welcome back. Three charts, then the Binance hack, the Fed, Alphabet, Amazon and MSTR, then the pushback. Every number is recomputed from the daily data, and the sources are at the bottom."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-6-chart-1.png",
      "alt": "Four panels of daily closes on the six US market sessions, Fri Oct 23 to Fri Oct 30, 2026: bitcoin in dollars down 4.8% on the week, Nasdaq 100 down 2.0%, S&P 500 down 0.6%, and MSTR priced in bitcoin per share down 6.1%.",
      "caption": "Daily closes on the six US market sessions, Fri Oct 23 to Fri Oct 30, each panel in its own units. Bitcoin is the UTC daily close; stocks are the 4pm ET close. MSTR is priced in bitcoin: the 4pm ET MSTR close divided by the same date's bitcoin UTC close. Source: Yahoo Finance, retrieved Nov 1, 2026.",
      "width": 1760,
      "height": 1152
    },
    {
      "type": "paragraph",
      "text": "The S&P 500 lost 0.6% on the week, the Nasdaq 100 lost 2.0% and bitcoin lost 4.8%. The weekly closes hide the timing. Through Wednesday the Nasdaq 100 was up 3.0% and the S&P 500 up 1.6%; bitcoin dipped Monday and recovered by midweek. Then two sessions did the damage: the Nasdaq 100 fell 4.8% from Wednesday's close to Friday's, and bitcoin fell 5.0% from Wednesday's UTC close. One timestamp note before any timing read: stock closes are 4pm ET and bitcoin closes are UTC midnight, so the daily points are not the same clock moment. MSTR fell 10.6% in dollars on the week. Priced in bitcoin it still fell 6.1%, so the stock's drop was more than bitcoin's own."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-6-chart-2.png",
      "alt": "Average dollars traded per US equity session by week in billions, bitcoin-linked trading (spot, ten spot bitcoin funds and MSTR) versus the Magnificent 7, weeks ending June 29 to Oct 26, 2026. Bitcoin-linked averaged $37.2 billion per session; the Mag 7 averaged $123.6 billion.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked = BTC spot + ten US spot bitcoin funds (including IBIT) + MSTR. Gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Nov 1, 2026.",
      "width": 1760,
      "height": 928
    },
    {
      "type": "paragraph",
      "text": "Gross BTC-linked trading averaged $37.2 billion per session this week, up 14% from $32.6 billion the week before. The Mag 7 averaged $123.6 billion, up 36% from $91.2 billion and the heaviest week since late July. Alphabet alone traded $39.7 billion on Thursday, about twice its Wednesday volume. This was an equity market event first: bitcoin volumes rose, but nothing like what hit the AI names. For scale, the Mag 7 traded about 3.3 times the entire bitcoin-linked complex per session, up from 2.8 times the week before."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-6-chart-3.png",
      "alt": "Net daily flows into US spot bitcoin funds in millions of dollars, Mon Oct 26 to Fri Oct 30, 2026: four positive days totaling $440.8 million, then a $643.2 million outflow on Friday.",
      "caption": "Net daily flows into US spot bitcoin funds, in $ millions. Source: Farside Investors, retrieved Nov 1, 2026.",
      "width": 1440,
      "height": 768
    },
    {
      "type": "paragraph",
      "text": "US spot bitcoin funds took in $440.8 million Monday through Thursday, four straight positive days. Friday took out $643.2 million in one session and turned the whole week negative at -$202.4 million. CryptoWatchDesk, reading the same Farside data, called Friday the largest single-day outflow since June 25 and put October as a whole $515.9 million in the red; The Block tied Friday's exit directly to the Binance hack disclosure the day before. BlackRock's IBIT alone lost $233.7 million on Friday, equal to about 5% of the $5.2 billion that traded in IBIT that day."
    },
    {
      "type": "heading",
      "text": "The other Thursday story: Binance's reported $6.3 billion hack."
    },
    {
      "type": "paragraph",
      "text": "While Thursday's PCE and GDP numbers landed, Binance said that about $6.3 billion of digital assets had been impacted by a security breach, per the BBC, and on Friday it confirmed hackers stole more than $6 billion, per the AP, in what the industry is calling the largest crypto theft on record. Wired reports that tracing firms suspect the North Korea-linked TraderTraitor group and that the theft itself took about 20 minutes. Binance froze assets after the breach; when withdrawals reopened over the weekend, customers pulled a net $3.64 billion, per The Block. Bitcoin fell 4.3% on Thursday, the disclosure day, and 0.7% on Friday."
    },
    {
      "type": "heading",
      "text": "The Fed held. Two officials wanted a hike."
    },
    {
      "type": "paragraph",
      "text": "Wednesday the FOMC held the funds rate at 3.75% to 4%, as widely expected. The vote was 10 to 2, and the dissents were the surprise: Governor Lisa Cook and Cleveland Fed president Beth Hammack both preferred to raise by a quarter point, per the statement. Chairman Warsh said politics played no role in the decision, with the midterm elections the following week."
    },
    {
      "type": "paragraph",
      "text": "The next morning the BEA released September PCE: headline prices up 0.5% on the month and 3.6% on the year, accelerating from 3.4% in August, with core up 3.1% on the year. The same morning, the advance estimate put third-quarter GDP growth at 3.4%, up from 2.2% in the second quarter. Inflation accelerating while growth runs hot is the combination that pushes rate hikes back onto the table; Yahoo Finance's read of the press conference was that a December hike now looks far more likely."
    },
    {
      "type": "heading",
      "text": "Alphabet's earnings selloff."
    },
    {
      "type": "paragraph",
      "text": "Alphabet reported Wednesday night: search advertising up 12% to $63.35 billion, below expectations, and negative free cash flow of $9.07 billion, far worse than the $2.7 billion analysts expected, while keeping full-year capital spending guidance at $195 to $205 billion. The stock fell 12.6% on Thursday. CNBC called it Alphabet's worst day ever, past the 11.63% record set in March 2020, erasing roughly $500 billion of market value. Microsoft reported the same night: capital spending of $45.2 billion, up 30% on the year but below the $50.67 billion analysts expected, and free cash flow down 27% to a still-positive $18.63 billion. Microsoft fell 0.2% on Thursday."
    },
    {
      "type": "heading",
      "text": "Amazon beat on the cloud and missed on the rest."
    },
    {
      "type": "paragraph",
      "text": "Thursday after the close: AWS revenue up 39% to $45.98 billion, above the $45.29 billion consensus, and Jassy said AWS growth should top 40% next year. But earnings per share of $1.89 missed the $1.96 estimate, total revenue of $201.94 billion missed by a hair, fourth-quarter guidance midpoint came in below expectations, and advertising missed. Amazon held its 2026 capital spending forecast at $220 billion and said it will spend meaningfully more in 2027. The stock fell 4.3% on Thursday with the rest of tech, then another 1.4% on Friday after its own report."
    },
    {
      "type": "heading",
      "text": "MSTR's record quarter, marked down."
    },
    {
      "type": "paragraph",
      "text": "Strategy reported Thursday: third-quarter operating income of $20.91 billion, the largest in its history and almost entirely the accounting gain on its bitcoin; net income attributable to common stockholders of $19.12 billion, or $44.75 a diluted share; holdings of 848,517 bitcoin. Michael Saylor called this \"the beginning of the next bitcoin bull market.\" The stock fell 7.8% the next day and 10.6% on the week."
    },
    {
      "type": "heading",
      "text": "The pushback."
    },
    {
      "type": "list",
      "items": [
        "\"Bitcoin is a haven from hawkish central banks.\" This week cannot settle that argument either way: bitcoin's 4.8% drop came the same week Binance disclosed a breach that the BBC and the AP called the largest crypto theft on record, so macro damage and crypto-specific damage are tangled together. What the data do say: bitcoin fell 2.4 times the Nasdaq 100's drop and 8 times the S&P 500's, and $643 million left the funds on Friday alone.",
        "\"The ETF bid is one-way money.\" Friday erased four inflow days in one session, and the week finished $202.4 million negative. The bid is a bid, until it is not.",
        "\"MSTR wins when bitcoin wins.\" MSTR posted a record $19.1 billion quarterly profit and still fell 10.6% on the week, 6.1% even measured in bitcoin. The premium to bitcoin contracted on good news.",
        "\"The market hates AI spending.\" Compare Thursday's two reporters. Alphabet fell 12.6% on negative free cash flow; Microsoft fell 0.2% with spending below estimates and cash flow positive. One way to read it: the market is not punishing the buildout, it is punishing the version that burns cash. That is an interpretation, not a measurement."
      ]
    },
    {
      "type": "heading",
      "text": "Next week."
    },
    {
      "type": "list",
      "items": [
        "Tuesday: the US midterm elections. Also the JOLTS job-openings report for September at 10am ET.",
        "Friday: the October jobs report at 8:30am ET, the first clean read on hiring since the Fed's hawkish split."
      ]
    },
    {
      "type": "paragraph",
      "text": "Bitcoin traded near $78,500 on Monday morning in Asia, its third straight day of gains, after dipping to about $77,600 late Sunday, per CoinDesk. Binance has reopened withdrawals."
    }
  ],
  "links": [
    {
      "label": "FOMC statement, October 28 (10-2 hold at 3.75-4%, Cook and Hammack dissenting for a hike)",
      "url": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm"
    },
    {
      "label": "Yahoo Finance Fed live coverage (widely expected, December hike odds, Warsh on politics)",
      "url": "https://finance.yahoo.com/economy/policy/live/fed-meeting-live-updates-interest-rates-held-steady-in-split-vote-warsh-says-politics-played-no-role-ahead-of-midterm-elections-191946928.html"
    },
    {
      "label": "BEA, Personal Income and Outlays, September 2026 (PCE +0.5% m/m, +3.6% y/y, core +3.1%)",
      "url": "https://www.bea.gov/news/2026/personal-income-and-outlays-september-2026"
    },
    {
      "label": "BEA, GDP advance estimate, Q3 2026 (+3.4%)",
      "url": "https://www.bea.gov/news/2026/gdp-advance-estimate-3rd-quarter-2026"
    },
    {
      "label": "CNBC on Alphabet's worst day ever and Microsoft's quarter",
      "url": "https://www.cnbc.com/2026/10/29/alphabet-google-microsoft-msft-shares-today-earnings.html"
    },
    {
      "label": "CNBC on Amazon's Q3",
      "url": "https://www.cnbc.com/2026/10/29/amazon-amzn-q3-earnings-report-2026.html"
    },
    {
      "label": "Strategy Q3 2026 results press release",
      "url": "https://www.strategy.com/press/strategy-announces-third-quarter-2026-financial-results_10-29-2026"
    },
    {
      "label": "Farside Investors, bitcoin fund daily flows",
      "url": "https://farside.co.uk/btc/"
    },
    {
      "label": "CryptoWatchDesk on Friday's outflow and October's total",
      "url": "https://cryptowatchdesk.com/news/etf-desk-oct-30-bitcoin-etfs-643-million-outflow-october-ends-negative-ether-outflow-156-million"
    },
    {
      "label": "BBC on the Binance disclosure",
      "url": "https://www.bbc.com/news/articles/cwg7xp8kx4v5o"
    },
    {
      "label": "AP on the confirmed theft amount",
      "url": "https://apnews.com/article/binance-cryptocurrency-security-hack-north-korea-550e9b876550f71f07098494fe735beb"
    },
    {
      "label": "Wired on the 20-minute theft and TraderTraitor attribution",
      "url": "https://www.wired.com/story/the-dollar63-billion-binance-hack-was-pulled-off-in-just-20-minutes/"
    },
    {
      "label": "The Block on the ETF outflow and weekend withdrawals",
      "url": "https://www.theblock.co/news/markets/2026-11-01-spot-bitcoin-etfs-largest-four-months-following-binance-hack-432270"
    },
    {
      "label": "CoinDesk on Monday's price",
      "url": "https://www.coindesk.com/markets/2026/11/02/bitcoin-claws-back-toward-usd79-000-as-markets-shake-off-crypto-s-biggest-hack"
    },
    {
      "label": "AP on Friday's close",
      "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-a01d3551e794fed1a0c317c20bc3f0a2"
    },
    {
      "label": "BLS, Employment Situation release schedule (Oct report Fri Nov 6, 8:30am ET)",
      "url": "https://www.bls.gov/schedule/news_release/empsit.htm"
    },
    {
      "label": "BLS, November release schedule (JOLTS Tue Nov 3, 10am ET)",
      "url": "https://www.bls.gov/schedule/2026/11_sched_list.htm"
    }
  ]
},
{
  "slug": "macro-receipts-issue-5",
  "title": "Bitcoin lost 0.5%. The Nasdaq lost 0.8%. That hides the whole week.",
  "date": "October 26, 2026",
  "description": "Week ending Oct 23: Meta and Tesla earnings, the AI trade's split, and what the full week of bitcoin ETF flows actually says.",
  "readingTime": "8 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "ETF flows",
    "Data"
  ],
  "links": [
    {
      "label": "Yahoo Finance daily price and volume history (retrieved October 25, 2026)",
      "url": "https://finance.yahoo.com/"
    },
    {
      "label": "CNBC, Oct 21: Tesla Q3 2026 earnings",
      "url": "https://www.cnbc.com/2026/10/21/tesla-tsla-q3-2026-earnings-report.html"
    },
    {
      "label": "CNBC, Oct 22: Meta Q3 earnings and negative free cash flow",
      "url": "https://www.cnbc.com/2026/10/22/meta-stock-q3-earnings-free-cash-flow.html"
    },
    {
      "label": "CNBC, Oct 23: Next week brings major risks for the stock market",
      "url": "https://www.cnbc.com/2026/10/23/next-week-brings-major-risks-for-the-stock-market-just-as-the-ai-trade-keeps-faltering.html"
    },
    {
      "label": "Reuters via Investing.com: Nasdaq futures drop as AI worries resurface, oil climbs",
      "url": "https://www.investing.com/news/stock-market-news/nasdaq-futures-drop-over-1-as-ai-worries-resurface-oil-climbs-4965180"
    },
    {
      "label": "CoinDesk, Oct 22: Bitcoin ETFs attract $1.08 billion in 3 days",
      "url": "https://www.coindesk.com/markets/2026/10/22/bitcoin-etfs-attract-usd1-08-billion-in-3-days-but-it-may-not-be-enough-for-a-steep-rally"
    },
    {
      "label": "CoinDesk, Oct 24: Crypto under weekend pressure, bitcoin slides below $80,000",
      "url": "https://www.coindesk.com/markets/2026/10/24/crypto-under-weekend-pressure-bitcoin-slides-below-usd80-000-on-u-s-middle-east-evacuations"
    },
    {
      "label": "CryptoBriefing, Oct 23: Spot bitcoin ETFs shed $635 million on October 22",
      "url": "https://cryptobriefing.com/spot-bitcoin-etfs-635-million-outflows-october-22/"
    },
    {
      "label": "TFTC: October 2026 bitcoin ETF flow table",
      "url": "https://www.tftc.io/bitcoin-etf-flows/october-2026"
    },
    {
      "label": "TIKR, Oct 17: Strategy stock fell nearly 10% after MSCI's index decision",
      "url": "https://www.tikr.com/blog/strategy-stock-fell-nearly-10-in-a-day-after-mscis-index-decision-heres-what-has-to-happen-before-november-11"
    },
    {
      "label": "news.bitcoin.com, Oct 26: full-week ETF flow tally",
      "url": "https://news.bitcoin.com/bitcoin-etf/blackrock-drives-305m-bitcoin-etf-comeback-with-676m-inflow/"
    },
    {
      "label": "FXStreet/Farside, Oct 26: Bitcoin ETFs break 2-week outflow streak",
      "url": "https://www.fxstreet.com/cryptocurrencies/news/bitcoin-etfs-break-2-week-outflow-streak-with-301m-comeback-202610261141"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Welcome back. Three charts, then what Meta and Tesla did, then the pushback. Every number is recomputed from the daily data, and the sources are at the bottom."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-5-chart-1.png",
      "alt": "Four panels of daily closes on the six US market sessions, Fri Oct 16 to Fri Oct 23, 2026: bitcoin in dollars down 0.5% on the week, Nasdaq 100 down 0.8%, S&P 500 down 0.5%, and MSTR priced in bitcoin per share up 7.3%.",
      "caption": "Daily closes on the six US market sessions, Fri Oct 16 to Fri Oct 23, each panel in its own units. Bitcoin is the UTC daily close; stocks are the 4pm ET close. MSTR is also priced in bitcoin: the 4pm ET MSTR close divided by the same date's bitcoin UTC close. Source: Yahoo Finance, retrieved Oct 25, 2026.",
      "width": 1760,
      "height": 1184
    },
    {
      "type": "paragraph",
      "text": "The Nasdaq 100 lost 0.8% on the week, the S&P 500 lost 0.5% and bitcoin lost 0.5%. The closes say nothing happened. The path says otherwise: by Wednesday the Nasdaq 100 was up 2.2%, bitcoin was up 3.1% and MSTR was up 12.2%. Thursday erased most of it. MSTR still finished up 6.7%, a week after it fell 9.6% in a day on MSCI's new index rules."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-5-chart-2.png",
      "alt": "Average dollars traded per US equity session by week in billions, bitcoin-linked trading (spot, ten spot bitcoin funds and MSTR) versus the Magnificent 7, recent weeks to Oct 23, 2026. Bitcoin-linked averaged $32.6 billion, 35.8% of the Mag 7.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked = BTC spot + ten US spot bitcoin funds (including IBIT) + MSTR. Gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Oct 25, 2026.",
      "width": 1440,
      "height": 768
    },
    {
      "type": "paragraph",
      "text": "Bitcoin-linked trading averaged $32.6 billion per session this week: $27.8 billion in spot, $2.69 billion in MSTR and $2.15 billion across the ten funds. The Mag 7 averaged $91.2 billion, down 2.0% from last week."
    },
    {
      "type": "paragraph",
      "text": "That makes bitcoin-linked trading 35.8% of the Mag 7, down from 39.6% last week and below the 13-week average of 39.9%. It was also 11.4% under last week, 15.8% under its own 12-week average and 28% under the $45.1 billion 200-session average. This was the quietest week for bitcoin-linked trading since early September. The busiest session was Thursday, the down day, at $38.9 billion."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-5-chart-3.png",
      "alt": "Scatter of daily bitcoin versus Nasdaq 100 percent moves over the last 250 US sessions to Oct 23, 2026, with this week's five sessions marked; daily correlation 0.44.",
      "caption": "One dot per US session, last 250 sessions to Oct 23, 2026. Dark dots are this week. Bitcoin is the UTC close, which lands 4 hours after the Nasdaq close. Source: Yahoo Finance.",
      "width": 1200,
      "height": 800
    },
    {
      "type": "paragraph",
      "text": "Over the last 250 sessions the daily correlation between bitcoin and the Nasdaq 100 is 0.44, and bitcoin has moved about 0.97% for each 1% in the Nasdaq 100. This week's five dots sit inside the usual cloud, including Thursday: Nasdaq 100 down 2.9%, bitcoin down 3.2%. Over overlapping five-session windows the fitted line has a slope of 0.83 and a drift term of -0.7 points. For this week's 0.8% Nasdaq 100 drop it predicts about 1.3% down for bitcoin. Bitcoin fell 0.5%. Slightly better than the pattern, nothing like a decoupling. Across the 250 sessions, the Nasdaq 100 fell 2% or more on 12 days and bitcoin fell on 11 of them, 3.0% on average."
    },
    {
      "type": "heading",
      "text": "The pushback: \"institutions are dumping bitcoin\""
    },
    {
      "type": "paragraph",
      "text": "Thursday's headline was that US spot bitcoin ETFs shed $635 million, the biggest one-day outflow of October. Some reads stopped there. The same data set says something softer:"
    },
    {
      "type": "list",
      "items": [
        "The three days before that brought in $1.08 billion (CoinDesk). Wednesday alone added about $528 million, with $235 million into IBIT and $212.7 million into Fidelity's fund.",
        "Thursday's $635 million took out about $254 million from IBIT. On those numbers the week through Thursday still nets out positive, at roughly +$445 million.",
        "Against $100 to $109 billion held across the funds, one $635 million day is about 0.6% of assets (CryptoBriefing). Friday brought another $138 million of outflows, and October as a whole is now moderately negative: about $314 million of net outflows through Friday (Farside Investors data).",
        "The price held the $81,000 area through Friday's close. On Saturday bitcoin slid under $80,000, its weakest level in over a month, as news broke of US evacuations across the Middle East; CoinDesk reported the slide alongside that news, citing WSJ reporting on the evacuations. Sunday evening bitcoin was around $79,900 on Yahoo."
      ]
    },
    {
      "type": "paragraph",
      "text": "The full week, Monday through Friday, still netted positive: about +$305 million across the five sessions, because the first three days brought in more than the last two took out (news.bitcoin.com's daily tally; Farside-based counts put the week at $301 million)."
    },
    {
      "type": "heading",
      "text": "What Meta and Tesla did"
    },
    {
      "type": "paragraph",
      "text": "Both reported Wednesday after the close, and the market took the two reports in opposite directions on the week."
    },
    {
      "type": "paragraph",
      "text": "Meta beat on revenue: $64.6 billion, up 26% on the year, against $63.4 billion expected. The problem was the cost of the AI build-out: free cash flow went negative at -$2.12 billion, the first negative quarter in more than a decade, and the company raised the floor of its full-year capex guidance to $135 billion from $130 billion. It also announced a new class of nonvoting shares to help finance the spending. The stock fell 7.0% Thursday and 9.4% on the week, and the cost of insuring Meta's debt hit a record (CNBC)."
    },
    {
      "type": "paragraph",
      "text": "Tesla beat modestly: 48 cents a share against 43 cents expected, revenue of $28.05 billion against $27.9 billion expected. Underneath, automotive revenue fell 3%, net income fell 29% to $787 million, capex more than doubled to $3.73 billion and free cash flow fell 62% to $1.53 billion. The stock dropped 3.1% Thursday with everything else, but finished the week up 4.9% (CNBC)."
    },
    {
      "type": "paragraph",
      "text": "One way to read the week: AI spending with no cash flow behind it got punished, and AI spending with some got tolerated. That is one week and one interpretation, not a rule. CNBC's own read was that Meta's results unnerved investors worried about the sustainability of AI spending plans. Alphabet and Microsoft report Wednesday, Amazon Thursday, and those three test whether the split holds. Alphabet fell 6.0% this week going into its report."
    },
    {
      "type": "heading",
      "text": "The week ahead"
    },
    {
      "type": "list",
      "items": [
        "Wednesday 2pm ET: the Fed's decision, wrapping its Oct 27-28 meeting. A hold at 3.75% to 4.00% is widely expected, with Chair Kevin Warsh taking the press conference. Inflation has been moving away from the Fed's 2% target, but a weak September jobs report and patient signals from Fed officials have curbed expectations of a hike (CNBC). September PCE inflation follows Thursday morning; core is expected at 3.1% on the year, up from 3.0%.",
        "Earnings: 163 S&P 500 companies report, including Alphabet and Microsoft on Wednesday and Amazon on Thursday (CNBC).",
        "Strategy's investor materials set its next tests for October 28 and 29, after MSCI's rule change put its index membership in question. The final MSCI list lands November 11 (TIKR).",
        "Oil is the wild card. Brent settled at $116.72 Friday, up 6.2% on the week, after Houthi strikes on Saudi targets sent crude to a five-month high (Reuters). On Saturday the US began evacuating personnel across the Middle East (WSJ reporting, cited by CoinDesk).",
        "Gold futures fell 4.1% on the week to $4,008 and dipped under $4,000 intraday Friday, touching $3,989.10. The 10-year yield ended at 4.99%, down 11bp on the week, with a 19bp drop on Thursday."
      ]
    }
  ]
},
{
  "slug": "macro-receipts-issue-4",
  "title": "Tech fell 5.5%. Bitcoin fell 1.3%. That is not decoupling.",
  "date": "October 19, 2026",
  "description": "Week ending Oct 16: the CPI aftermath, bitcoin vs the Mag 7 in dollars, and a fix to Issue 3.",
  "readingTime": "8 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "CPI",
    "Data"
  ],
  "links": [
    {
      "label": "Yahoo Finance daily price and volume history (retrieved October 18, 2026)",
      "url": "https://finance.yahoo.com/"
    },
    {
      "label": "CNBC, Oct 14: Consumer prices rose 3.7% annually in September as gas prices skyrocket",
      "url": "https://www.cnbc.com/2026/10/14/cpi-inflation-report-september-2026.html"
    },
    {
      "label": "CNBC, Oct 16: U.S. Treasury yields waver as traders wrap up volatile week",
      "url": "https://www.cnbc.com/2026/10/16/us-treasury-yields-investors-hot-inflation-data-.html"
    },
    {
      "label": "CNBC, Oct 16: U.S. crude oil tops $100 as Iran escalates Hormuz attacks",
      "url": "https://www.cnbc.com/2026/10/16/oil-price-today-iran-strait-hormuz-ukraine-russia.html"
    },
    {
      "label": "NBC News, Oct 16: Tech stocks erase $1 trillion of wealth as oil surges to $110",
      "url": "https://www.nbcnews.com/business/energy/oil-prices-hormuz-iran-ukraine-rcna603919"
    },
    {
      "label": "Investing.com, Oct 16: Nasdaq notches worst week since late June with a 4.5% slide",
      "url": "https://www.investing.com/news/stock-market-news/nasdaq-futures-edge-lower-as-ai-spending-fed-rate-concerns-weigh-4952930"
    },
    {
      "label": "Yahoo Finance, Oct 16: Strategy stock falls 10% as Michael Saylor's bitcoin giant faces index-level threat",
      "url": "https://finance.yahoo.com/markets/crypto/article/strategy-stock-falls-10-as-michael-saylors-bitcoin-giant-faces-index-level-threat-193944684.html"
    },
    {
      "label": "Decrypt: Bitcoin ETFs shed nearly $1 billion in two weeks",
      "url": "https://decrypt.co/381246/bitcoin-etfs-shed-nearly-1-billion-two-weeks-uptober-red"
    },
    {
      "label": "CNBC, Oct 13: Bank earnings October 2026: Live updates",
      "url": "https://www.cnbc.com/2026/10/13/bank-earnings-live-updates.html"
    },
    {
      "label": "AP, Oct 13: JPMorgan, Citi, Goldman and Wells Fargo earnings",
      "url": "https://apnews.com/article/jpmorgan-citi-goldman-wells-banks-earnings-bonds-f3e3daf4ebed0e99a744aa7bac5e86ee"
    },
    {
      "label": "AP, Oct 16: Fed chair Warsh pledges price stability but avoids hints about rates",
      "url": "https://apnews.com/article/us-economy-warsh-fed-ai-imf-4c80750c113a82a464a46f58a4fdab43"
    },
    {
      "label": "CNBC, Oct 18: Meta, Tesla earnings preview: Week of Oct. 19",
      "url": "https://www.cnbc.com/2026/10/18/meta-tesla-netflix-earnings-preview.html"
    },
    {
      "label": "Investopedia: What to expect in markets this week",
      "url": "https://www.investopedia.com/what-to-expect-in-markets-this-week-meta-tesla-report-airlines-streaming-giants-results-also-due-earnings-12173877"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "Welcome back. Three charts this week, then what CPI did, which is what I promised last Monday. Every number is recomputed from the daily data, and the sources are at the bottom."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-4-chart-1.png",
      "alt": "Indexed lines from the Fri Oct 9 close = 100 across the week ending Oct 16, 2026. Gold futures ends down 0.8%, bitcoin down 1.3%, the S&P 500 down 1.9%, the Nasdaq 100 down 5.5%, and MSTR down 11.3%. Annotations mark Wednesday's hotter-than-forecast CPI and Friday's MSCI index rule news.",
      "caption": "Fri Oct 9 close = 100. US session dates. Bitcoin is the UTC daily close. Source: Yahoo Finance, retrieved Oct 18, 2026.",
      "width": 1460,
      "height": 880
    },
    {
      "type": "paragraph",
      "text": "The Nasdaq 100 lost 5.5% on the week and the S&P 500 lost 1.9%. Bitcoin fell 1.3%. MSTR, the company that holds a pile of it, fell 11.3%, including 9.6% on Friday alone."
    },
    {
      "type": "heading",
      "text": "Bitcoin vs the Mag 7, in dollars"
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-4-chart-2.png",
      "alt": "Stacked bars of weekly average dollars traded per US session in bitcoin spot, spot bitcoin funds and MSTR, with the Magnificent 7 as a line, April to October 2026. Bitcoin-linked trading is $36.8 billion per session this week against $93.0 billion for the Mag 7. A lower panel shows bitcoin-linked trading at 40% of the Mag 7.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked = BTC spot + ten US spot bitcoin funds (including IBIT) + MSTR. Gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Oct 18, 2026.",
      "width": 1460,
      "height": 1200
    },
    {
      "type": "paragraph",
      "text": "Bitcoin-linked trading averaged $36.8 billion per session this week: $31.9 billion in spot, $2.92 billion in MSTR, and $1.97 billion across the funds, of which IBIT was $1.63 billion. The Mag 7 averaged $93.0 billion, up 8.1% from last week."
    },
    {
      "type": "paragraph",
      "text": "That makes bitcoin-linked trading 39.6% of the Mag 7, down from 44.5% last week and about even with the 13-week average of 39.1%. The bars say the same thing without the ratio. Bitcoin-linked trading was 3.8% below last week and 3.7% below its own 12-week average, and $36.8 billion is about 20% under the $46.1 billion 200-session average I used in Issue 2. The funds were the quiet part, 20% below their 12-week average. MSTR was 2.2% above its. The busiest session was Thursday, at $47.6 billion."
    },
    {
      "type": "heading",
      "text": "The pushback: \"bitcoin decoupled from tech\""
    },
    {
      "type": "paragraph",
      "text": "I saw this line a few times after Friday. Bitcoin fell 1.3% while the Nasdaq 100 fell 5.5%, so the story goes that bitcoin has cut the cord. The data does not say that."
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-4-chart-3.png",
      "alt": "Scatter plot of 250 US sessions. The horizontal axis is the Nasdaq 100 daily move in percent, the vertical axis is bitcoin's move over the same sessions. A dashed line shows bitcoin moving about 0.98% for each 1% in the Nasdaq 100. This week's dark dots cluster near zero on both axes, labeled 10-12 through 10-16.",
      "caption": "One dot per US session, last 250 sessions to Oct 16, 2026. Dark dots are this week. Bitcoin is the UTC close, which lands 4 hours after the Nasdaq close. Source: Yahoo Finance.",
      "width": 1460,
      "height": 980
    },
    {
      "type": "list",
      "items": [
        "Over the last 250 sessions, the daily correlation between bitcoin and the Nasdaq 100 is 0.44. Bitcoin has moved about 0.98% for each 1% in the Nasdaq 100.",
        "Over overlapping five-session windows the fitted line has a slope of 0.85 and a drift term of -0.8 points, because bitcoin has been trending down over this stretch. For a 5.5% Nasdaq 100 drop it predicts about 5.4% down for bitcoin. Drop the drift term and it is still about 4.7%. Bitcoin fell 1.3%. So it did hold up better than usual.",
        "But it fell on both big Nasdaq days this week: 1.8% on Wednesday (Nasdaq 100 down 2.0%) and 0.8% on Friday (down 2.5%). Across the 250 sessions, the Nasdaq 100 fell 2% or more on 11 days, and bitcoin fell on 10 of them, 3.0% on average.",
        "In earlier five-session windows where the Nasdaq 100 fell 4% or more, bitcoin averaged about 8.9% down (12 windows, which overlap). Only one, the week of Jul 17 at 0.4% down, held up better than this week."
      ]
    },
    {
      "type": "paragraph",
      "text": "So: a smaller drop, same direction. One limit of this data: bitcoin's daily close is 4 hours after the stock close, so the two moves do not cover identical hours. Sunday evening bitcoin was around $82,400 on Yahoo, which is a bounce, but it is one week."
    },
    {
      "type": "heading",
      "text": "What CPI did"
    },
    {
      "type": "paragraph",
      "text": "Wednesday's September CPI came in hot. Headline was +0.6% on the month and 3.7% on the year, against 0.6% and 3.6% expected. Core was +0.3% and 2.6%, against 0.2% and 2.5% (CNBC). Gasoline rose 9.1% on the month and was about half of the headline gain. The Fed raised 25bp in September, to 3.75%-4%, and its next meeting is Oct 27 and 28."
    },
    {
      "type": "paragraph",
      "text": "Wednesday's moves, against Tuesday's closes: Nasdaq 100 down 2.0%, S&P 500 down 1.1%, gold down 1.7%, MSTR down 5.9%, bitcoin down 1.8%. The 10-year yield jumped when the number hit, then closed at 5.19%, 3bp lower on the day."
    },
    {
      "type": "paragraph",
      "text": "Thursday's PPI was worse: +6.3% on the year against 5.5% expected (CNBC). Fed Chair Warsh would not signal on rates: \"I don't prejudge meetings,\" he said Thursday (CNBC, AP)."
    },
    {
      "type": "heading",
      "text": "Scorecard"
    },
    {
      "type": "table",
      "head": [
        "",
        "Last",
        "Change"
      ],
      "rows": [
        [
          "Gold futures",
          "$4,181",
          "Week -0.8%, year to date -3.7%. 21.4% below the Jan 29 high of $5,318."
        ],
        [
          "10-year Treasury yield",
          "5.10%",
          "Week -15bp, year to date +93bp."
        ],
        [
          "Dollar index",
          "101.84",
          "Week -0.4%, year to date +3.6%."
        ],
        [
          "S&P 500",
          "7,659",
          "Week -1.9%, year to date +11.9%. 2.0% below the Oct 6 high."
        ],
        [
          "Nasdaq 100",
          "29,188",
          "Week -5.5%, year to date +15.6%. 6.5% below the Oct 6 high."
        ],
        [
          "Russell 2000",
          "2,721",
          "Week -3.1%, year to date +9.7%."
        ],
        [
          "Bitcoin",
          "$81,501",
          "Week -1.3% to the Friday close, year to date -6.9%. Sunday evening (PT) it was about $82,400."
        ],
        [
          "WTI crude",
          "$101.41",
          "Week +10.4%, year to date +76.6%. Brent closed at $109.86."
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "*Friday Oct 16 closes. Week is versus the Oct 9 close, year to date versus the Dec 31 close. Yields in basis points (bp). Bitcoin is the UTC daily close, as on the charts. Source: Yahoo Finance daily data.*"
    },
    {
      "type": "heading",
      "text": "Bonds and the Fed"
    },
    {
      "type": "paragraph",
      "text": "The 10-year closed at 5.10%, 15bp below last Friday's 5.24%, even with the hot CPI and PPI. For the year it is still up 93bp. The Fed meets Oct 27 and 28."
    },
    {
      "type": "heading",
      "text": "Gold"
    },
    {
      "type": "paragraph",
      "text": "Gold futures closed at $4,181, down 0.8% on the week and 21.4% below its January high. It fell 1.7% on CPI day, which is the opposite of the safe-haven story. This year it has traded against yields, and a hot print that points to higher rates hurts it."
    },
    {
      "type": "heading",
      "text": "Bitcoin"
    },
    {
      "type": "paragraph",
      "text": "Bitcoin closed Friday at $81,501 (UTC), down 1.3% on the week, 6.9% below where the year started, and down 2.5% for October. It briefly slipped under $80,000 on Thursday (Decrypt). Saturday closed at $81,382."
    },
    {
      "type": "paragraph",
      "text": "A correction to Issue 3: I wrote that bitcoin was 28.4% below \"last October's close high of $115,271\". That number is the Oct 13, 2025 close, the highest close in the 52-week window I used, not the record. The record close in Yahoo's full BTC-USD history (back to 2014) is $124,753 on Oct 6, 2025. On Issue 3's own date, the Oct 9 close of $82,546 was 33.8% below it. Today's $81,501 is 34.7% below. Sorry for the mistake."
    },
    {
      "type": "paragraph",
      "text": "US spot bitcoin ETFs lost $228.6 million this week, after $681.1 million the week before (SoSoValue via Decrypt). Wednesday was the worst day, at $261.4 million out. That is about $615 million out for October so far, in a month people call Uptober. Trackers differ slightly on flows, so treat the exact figures as approximate."
    },
    {
      "type": "paragraph",
      "text": "On MSTR: it closed at $136.83, down 11.3% on the week. Friday it dropped 9.6% on $4.35 billion traded, against a $2.56 billion Monday-to-Thursday average. The trigger was a Yahoo Finance report that MSCI's new rules could remove \"non-operating\" companies like Strategy from its indexes. The final list comes Nov 11, effective after the close on Nov 30. Fundstrat's Sean Farrell estimates around $2 billion of selling across MSCI-linked products, and thinks the market can absorb it (one analyst's estimate, see Notes). IBIT closed at $46.15, down 0.9%."
    },
    {
      "type": "heading",
      "text": "US tech"
    },
    {
      "type": "paragraph",
      "text": "The Nasdaq 100 fell 5.5% to 29,188. The Nasdaq composite fell 4.5%, its worst week since late June (Investing.com). Tech stocks lost more than $1 trillion on Friday alone, and the Philadelphia semiconductor index fell for an eighth straight day, the longest streak since 2008 (NBC). Memory chips led it down after a report of a Chinese advance in memory: Micron down 14.6%, Samsung 17.8% and SK Hynix 24.3% on the week (Investing.com, single source)."
    },
    {
      "type": "paragraph",
      "text": "Nvidia fell 6.6% to $214.13, Tesla 7.3% to $354.72, Amazon 4.7%, Alphabet 3.1%, Meta 1.3% to $709.33 and Microsoft 1.1% to $529.05. Apple rose 2.0% to $343.46."
    },
    {
      "type": "paragraph",
      "text": "Oil did not help. Brent closed at $109.86, its highest close since May 19, and WTI rose 10.4% on the week. Nine or more ships have been attacked near Hormuz since last Sunday, and Hormuz exports run at about 70% of prewar levels (Kpler via CNBC). JPMorgan reported Q3 EPS of $5.57, a miss against analyst estimates of $5.90 (CNBC, LSEG) to $5.93 (AP)."
    },
    {
      "type": "heading",
      "text": "This week"
    },
    {
      "type": "list",
      "items": [
        "Tue, Oct 20: GM earnings.",
        "Wed, Oct 21: Meta and Tesla earnings.",
        "About 70 S&P 500 companies report this week. Alphabet, Microsoft and Amazon report the following week, and Apple on Nov 2."
      ]
    },
    {
      "type": "paragraph",
      "text": "With Meta and Tesla both down on the week going into earnings, the Mag 7 line on Chart 2 should get interesting. I will check the dollars again next Monday."
    },
    {
      "type": "heading",
      "text": "The close"
    },
    {
      "type": "paragraph",
      "text": "That is issue four. If a number is wrong, reply and tell me. I read every reply and fix mistakes in the open, like the one above. Next Monday: what the Meta and Tesla reports did to all of this."
    },
    {
      "type": "paragraph",
      "text": "Kumar"
    },
    {
      "type": "heading",
      "text": "Sources and method"
    },
    {
      "type": "list",
      "items": [
        "Prices and volumes: Yahoo Finance daily history for BTC-USD, MSTR, IBIT, FBTC, ARKB, BITB, GBTC, BTCO, HODL, BRRR, EZBC, BTCW, NVDA, MSFT, AAPL, GOOGL, AMZN, META and TSLA, plus index, gold, oil, dollar and yield series, retrieved Oct 18, 2026 (finance.yahoo.com). Dollar volume = daily close times share volume (BTC-USD volume is already in dollars). Unofficial source, credited. The record-close check uses the full BTC-USD daily history.",
        "Matched sessions: only dates when US equities traded; each weekly average is per session. Gross trading across all channels overlaps and is not net flows.",
        "Correlation, slope and window figures are my calculations from the same Yahoo daily data.",
        "CPI figures, the Fed's September hike and the Oct 27-28 meeting: CNBC, Oct 14, \"Consumer prices rose 3.7% annually in September as gas prices skyrocket\"",
        "PPI, 10-year yield and Warsh's comments: CNBC, Oct 16, \"U.S. Treasury yields waver as traders wrap up volatile week\"",
        "Brent close, Hormuz attacks and exports: CNBC, Oct 16, \"U.S. crude oil tops $100 as Iran escalates Hormuz attacks\"",
        "Tech selloff and semiconductor streak: NBC News, Oct 16, \"Tech stocks erase $1 trillion of wealth as oil surges to $110\"",
        "Nasdaq composite week and memory-chip losses: Investing.com, Oct 16, \"Nasdaq notches worst week since late June with a 4.5% slide\"",
        "MSCI rules, Strategy and the Fundstrat estimate: Yahoo Finance, Oct 16, \"Strategy stock falls 10% as Michael Saylor's bitcoin giant faces index-level threat\"",
        "ETF flows and the $80,000 dip: Decrypt, \"Bitcoin ETFs shed nearly $1 billion in two weeks\"",
        "JPMorgan results: CNBC, Oct 13, \"Bank earnings October 2026: Live updates\" and AP, Oct 13",
        "Warsh: AP, Oct 16, \"Fed chair Warsh pledges price stability but avoids hints about rates\"",
        "Week ahead: CNBC, Oct 18, \"Meta, Tesla earnings preview: Week of Oct. 19\" and Investopedia"
      ]
    },
    {
      "type": "paragraph",
      "text": "*Not investment advice. Charts and numbers are for information only.*"
    }
  ]
},
{
  "slug": "macro-receipts-issue-3",
  "title": "Bitcoin fell 2.3%. Its volume says less than you think.",
  "date": "October 12, 2026",
  "description": "A quieter week for bitcoin, the Mag 7 comparison, and why trading volume says more about the size of a move than its direction.",
  "readingTime": "7 min read",
  "tags": [
    "Macro Receipts",
    "Bitcoin",
    "Liquidity",
    "Data"
  ],
  "links": [
    {
      "label": "Yahoo Finance daily price and volume history (retrieved October 10, 2026)",
      "url": "https://finance.yahoo.com/"
    },
    {
      "label": "Yahoo equity column definitions",
      "url": "https://finance.yahoo.com/quote/MSFT/history/?fr=sycsrp_catchall"
    },
    {
      "label": "Yahoo crypto provider",
      "url": "https://coinmarketcap.com/academy/article/how-yahoo-finance-powers-its-crypto-data-with-coinmarketcap-api"
    }
  ],
  "body": [
    {
      "type": "paragraph",
      "text": "*Macro Receipts, Issue 3. Week ending Friday, Oct 9, 2026. Bitcoin and weekend news as of Sunday Oct 11. Originally published on Oct 12, 2026. Corrected Oct 19, 2026: the bitcoin drawdown below cited a close high of $115,271 (Oct 13, 2025) instead of the record close of $124,753 (Oct 6, 2025). It was 33.8% below the record, not 28.4% below the lower figure. See Issue 4.*"
    },
    {
      "type": "heading",
      "text": "Bitcoin vs the Mag 7, in dollars"
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-3-chart-1.svg",
      "alt": "Stacked bars of weekly average dollars traded per US session in bitcoin spot, spot bitcoin funds and MSTR, with the Magnificent 7 as a line, April to October 2026. Bitcoin-linked trading is $38.3 billion per session this week against $85.9 billion for the Mag 7. A lower panel shows bitcoin-linked trading at 45% of the Mag 7.",
      "caption": "Average dollars traded per US equity session, by week, in billions. Sessions are NYSE trading days only, so bitcoin weekends and holidays are left out of both sides. Bitcoin-linked = BTC spot + ten US spot bitcoin funds (including IBIT) + MSTR. Gross trading, not net flows. Source: Yahoo Finance daily history, retrieved Oct 10, 2026.",
      "width": 1600,
      "height": 1152
    },
    {
      "type": "paragraph",
      "text": "This week bitcoin-linked trading averaged $38.3 billion per session: $33.0 billion in spot, $3.05 billion in MSTR, and $2.21 billion across the funds, of which IBIT was $1.82 billion. The Mag 7 averaged $85.9 billion, and Nvidia alone $24.2 billion."
    },
    {
      "type": "paragraph",
      "text": "The ratio looks like a bitcoin win: bitcoin-linked trading was 45% of the Mag 7, against 38% over the last 13 weeks. Read the bars before you celebrate. Bitcoin-linked trading was 1.6% above its own 12-week average. The Mag 7 was 13.7% below its. The gap narrowed because the big stocks cooled, not because bitcoin picked up. And $38.3 billion is 17% under the $46.1 billion per-session average I used in Issue 2 for the past 200 sessions."
    },
    {
      "type": "heading",
      "text": "The pushback"
    },
    {
      "type": "image",
      "src": "/writing/macro-receipts-issue-3-chart-2.svg",
      "alt": "Scatter plot of 250 US sessions. The horizontal axis is the size of bitcoin's daily price move in percent, the vertical axis is bitcoin-linked dollars traded. Dots rise to the right. Green dots are up days and red dots are down days, mixed throughout.",
      "caption": "One dot per US session, last 250 sessions to Oct 9, 2026. Price move is UTC close to close. Labeled dots are this week. Source: Yahoo Finance.",
      "width": 1600,
      "height": 896
    },
    {
      "type": "paragraph",
      "text": "The line you will read this week is that bitcoin is sliding on \"low volume\". It was a quiet week, and the ETFs did lose money: US spot funds shed $484.9 million on Wednesday and about $244 million on Thursday, per The Crypto News, citing fund flow data. But volume is not a direction signal."
    },
    {
      "type": "paragraph",
      "text": "In the last 250 sessions, the 25 biggest price moves (about 4.4% or more in either direction) averaged $81 billion of bitcoin-linked trading. Every other session averaged $50 billion. Of those 25 days, 14 were up and 11 were down. Volume follows how far the price moves, not which way. The size of the move explains about a quarter of the swings in volume (R squared 0.25). So low volume mostly says the week was calm. It was a 2.3% drop with one session, Thursday, above $50 billion ($52.9 billion, with bitcoin down 1.9%)."
    },
    {
      "type": "paragraph",
      "text": "Fair warning on the other side: the busiest 25 sessions of the year skew down, 16 down to 9 up, and that window includes last October's crash. Volume spikes are more often a selloff than a rally. Even so, \"volume has to come back before it can rise\" is a story, not a test."
    },
    {
      "type": "heading",
      "text": "Scorecard"
    },
    {
      "type": "table",
      "head": [
        "",
        "Last",
        "Change"
      ],
      "rows": [
        [
          "Gold futures",
          "$4,216",
          "Week +1.3%, year to date -2.9%"
        ],
        [
          "10-year Treasury yield",
          "5.24%",
          "Week -3bp, year to date +108bp"
        ],
        [
          "Dollar index",
          "102.21",
          "Week +0.3%, year to date +4.0%"
        ],
        [
          "S&P 500",
          "7,811.5",
          "Week +1.2%, year to date +14.1%. Record close Tuesday."
        ],
        [
          "Nasdaq 100",
          "30,883",
          "Week +0.2%, year to date +22.3%. Record close Tuesday."
        ],
        [
          "Russell 2000",
          "2,807",
          "Week -0.9%, year to date +13.1%"
        ],
        [
          "Bitcoin",
          "$82,546",
          "Week -2.3% to Fri close, year to date -5.7%. Sunday evening (PT) price was about $83,750."
        ],
        [
          "WTI crude",
          "$91.85",
          "Week +0.8%, year to date +60.0%"
        ]
      ]
    },
    {
      "type": "paragraph",
      "text": "*Friday Oct 9 closes. Week is versus the Oct 2 close, year to date versus the Dec 31 close. Yields in basis points (bp). Bitcoin is the UTC daily close, as on the charts. Source: Yahoo Finance daily data.*"
    },
    {
      "type": "heading",
      "text": "Bonds and the Fed"
    },
    {
      "type": "paragraph",
      "text": "The 10-year closed the week at 5.24%, 3bp lower than a week ago. Monday it closed at 5.31%, the high for the year. Reuters says it touched a 24-year high on Wednesday. The 2-year ended at 4.79%."
    },
    {
      "type": "paragraph",
      "text": "The Fed minutes on Wednesday said officials expect another rate hike before year end, with no sign of when. CNBC reads that as a December question. The next decisions are Oct 28 and Dec 9. Consumers are not enjoying this: the University of Michigan survey put sentiment at 46.3 (Invested Alpha), and Reuters says near-term expectations hit an all-time low."
    },
    {
      "type": "heading",
      "text": "Gold"
    },
    {
      "type": "paragraph",
      "text": "Gold futures closed at $4,216, up 1.3% on the week, with Friday its best day in about five weeks. That leaves gold 20.7% below its Jan 29 closing high of $5,318. Gold rose while the 10-year barely moved, which fits what Issue 1 showed: it has been trading against yields, and when yields pause it gets to breathe."
    },
    {
      "type": "heading",
      "text": "Bitcoin"
    },
    {
      "type": "paragraph",
      "text": "Bitcoin closed Friday at $82,546, down 2.3% on the week, 5.7% below where it started the year and 33.8% below its record close of $124,753 (Oct 6, 2025). It rose 1.5% on Monday, to $85,787, then gave it all back: $83,276 Wednesday, $81,676 Thursday, with an intraday low of $80,427. Saturday closed at $82,912, and it was near $83,750 Sunday evening. The US government moved about $1.44 billion of bitcoin during the week, per Block Insider, which I could not tie to a sale."
    },
    {
      "type": "paragraph",
      "text": "Sizing it, in the same units as Chart 1: MSTR traded $3.05 billion a session this week, 13% above its 12-week average, while the funds were 8.7% below theirs. MSTR closed at $154.34 (down 3.5%) and IBIT at $46.55 (down 2.5%)."
    },
    {
      "type": "heading",
      "text": "US tech"
    },
    {
      "type": "paragraph",
      "text": "The Nasdaq 100 rose 0.2% to 30,883, below Tuesday's record close of 31,224. The S&P 500 finished at 7,811.5, up 1.2% for the week, and 0.1% under its Tuesday record. The Russell 2000 fell 0.9%. Microsoft rose 3.4% to $535.07, Nvidia fell 2.0% to $229.28, Tesla rose 3.3% to $382.70."
    },
    {
      "type": "paragraph",
      "text": "Reuters called it a tepid rally with no edge on Iran headlines. President Trump said the US will not strike Iran before the midterms and called talks productive, but CNBC reports tanker attacks in the Strait of Hormuz hit a wartime high, and WTI settled at $91.85. CNN adds on Sunday that Iran has struck more than a dozen ships since the end of September and that crude is staying above $100 a barrel (that is Brent, not WTI)."
    },
    {
      "type": "heading",
      "text": "This week"
    },
    {
      "type": "list",
      "items": [
        "**Mon, Oct 12: Columbus Day**: US stocks trade. The cash Treasury market is closed, so there is no 10-year print that day.",
        "**Tue, Oct 13: JPMorgan earnings**: Expected EPS $5.90. The first big bank report. Wells Fargo, Goldman, Citi, Bank of America and Morgan Stanley follow.",
        "**Wed, Oct 14: September CPI**: Forecast headline +0.6% on the month and 3.6% on the year. Core +0.2% on the month (CMC Markets)."
      ]
    },
    {
      "type": "paragraph",
      "text": "S&P 500 earnings growth is expected near 30% for the quarter (LSEG via Reuters), with tech at 66.5%. CPI is the number that decides whether the Fed minutes turn into a December hike. Bitfinex analysts see it as the trigger that could break the $84,000 to $87,722 range, which bitcoin has now fallen out of on the low side."
    },
    {
      "type": "heading",
      "text": "The close"
    },
    {
      "type": "paragraph",
      "text": "That is issue three. If a number is wrong, reply and tell me. I read every reply and fix mistakes in the open. Next Monday: what CPI did to all of the above."
    },
    {
      "type": "paragraph",
      "text": "Kumar"
    },
    {
      "type": "heading",
      "text": "Sources and method"
    },
    {
      "type": "list",
      "items": [
        "Prices and volumes: Yahoo Finance daily history for BTC-USD, MSTR, IBIT, FBTC, ARKB, BITB, GBTC, BTCO, HODL, BRRR, EZBC, BTCW and NVDA, MSFT, AAPL, GOOGL, AMZN, META, TSLA, retrieved Oct 10, 2026. Dollar volume = daily close times share volume (BTC-USD volume is already in dollars). Unofficial source; Yahoo credited as in Issue 2.",
        "Matched sessions: only dates when US equities traded; each weekly average is per session. Gross trading across all channels can overlap and is not net flows.",
        "Market close, Iran, earnings expectations, Michigan expectations: Reuters via Yahoo Finance, Oct 9. Market recap: Kiplinger, Oct 9. Sentiment 46.3 and gold best day: Invested Alpha, Oct 9.",
        "Weekend Hormuz update: CNN, Oct 11. Bitcoin Sunday price: Yahoo Finance live quote, Oct 11. Fed minutes: CNBC, Oct 7. Bitcoin ETF flows, $80,427 low, Bitfinex range: The Crypto News, Oct 9. Government transfer: Block Insider, Oct 9. Tanker attacks: CNBC, Oct 9.",
        "Week ahead: CMC Markets, Oct 9 (JPMorgan, CPI forecasts). Core CPI forecast is a single-source figure."
      ]
    },
    {
      "type": "paragraph",
      "text": "*Not investment advice. Charts and numbers are for information only.*"
    }
  ]
},
  {
    slug: "macro-receipts-issue-2",
    title: "Bitcoin's price recovered. Its trading intensity didn't.",
    date: "October 6, 2026",
    description:
      "Bitcoin made a new price high, but its trading volume has not kept pace with its size or with Nvidia. A look at 200-week dollar trading activity on matched US equity sessions.",
    readingTime: "8 min read",
    tags: ["Macro Receipts", "Bitcoin", "Liquidity", "Data"],
    links: [
      {
        "label": "Yahoo Finance daily price and volume history (retrieved October 6, 2026)",
        "url": "https://finance.yahoo.com/"
      },
      {
        "label": "Yahoo equity column definitions",
        "url": "https://finance.yahoo.com/quote/MSFT/history/?fr=sycsrp_catchall"
      },
      {
        "label": "Yahoo crypto provider",
        "url": "https://coinmarketcap.com/academy/article/how-yahoo-finance-powers-its-crypto-data-with-coinmarketcap-api"
      },
      {
        "label": "USD spot-volume method",
        "url": "https://support.coinmarketcap.com/hc/en-us/articles/360043395912-Volume-Open-Interest-Market-Pair-Cryptoasset-Exchange-Aggregate"
      },
      {
        "label": "Reported-volume caveats",
        "url": "https://support.coinmarketcap.com/hc/en-us/articles/360043675052-Market-Pair-Ranking-Confidence-Indicator"
      },
      {
        "label": "Circulating supply archive",
        "url": "https://raw.githubusercontent.com/coinmetrics/data/f1a36afb962731c387bb03982758ab0103063da5/csv/btc.csv"
      },
      {
        "label": "ETF market structure and depth",
        "url": "https://www.kaiko.com/resources/btc-etfs-impact-on-spot-market-structure"
      },
      {
        "label": "MSTR treasury start",
        "url": "https://www.businesswire.com/news/home/20200811005331/en/MicroStrategy-Adopts-Bitcoin-as-Primary-Treasury-Reserve-Asset"
      },
      {
        "label": "US spot-product approvals",
        "url": "https://www.congress.gov/crs-product/IF12573"
      },
      {
        "label": "Derivatives context, not added to the chart",
        "url": "https://www.cmegroup.com/newsletters/quarterly-cryptocurrencies-report/2025-q4-cryptocurrency-insights.html"
      }
    ],
    body: [
      {
        "type": "paragraph",
        "text": "Bitcoin made a new price high. Its trading engine has had a harder time finding a higher gear."
      },
      {
        "type": "paragraph",
        "text": "That was my question after plotting twelve years of dollar trading volume. The climb before 2021 is striking. Since then, the line looks much less convincing. Compare it with Nvidia and the gap gets hard to ignore."
      },
      {
        "type": "paragraph",
        "text": "But the first explanation was too simple. Bitcoin volume has not been flat at $30 billion a day since 2021. It fell, recovered, and slowed again. Adding ETFs and Strategy shares gives us a fuller picture. The question that survives those checks is whether trading activity has kept up with the asset's size."
      },
      {
        "type": "heading",
        "text": "The long view"
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-2-matched-comparison.png",
        "alt": "Weekly dollar trading activity, 200-week average, for Nvidia, the Magnificent Seven basket, BTC-linked gross activity and BTC spot, on matched US equity sessions.",
        "caption": "200-week average of weekly dollar trading activity on matched US equity sessions, in billions of US dollars per week, linear scale. Source: Yahoo Finance daily history, retrieved October 6, 2026.",
        "width": 2160,
        "height": 1080
      },
      {
        "type": "paragraph",
        "text": "I pulled daily Yahoo Finance history, kept only dates when all seven selected equities traded, summed that dollar activity into complete weeks, and took a 200-week simple moving average. Bitcoin weekends and US equity holidays are excluded. Each weekly sum includes only these matched sessions, and each 200-week average uses the same calendar horizon. The chart shows actual billions of dollars per week on a linear scale, not an index."
      },
      {
        "type": "paragraph",
        "text": "Through October 4, 2026, Bitcoin's spot average is $195.15 billion per matched week. Add eleven selected US spot funds and MSTR, and gross BTC-linked activity is $219.95 billion. The seven-ticker Magnificent Seven basket is $485.60 billion. Nvidia alone is $139.66 billion. These are average weekly trading amounts, not market values or net money entering the assets."
      },
      {
        "type": "paragraph",
        "text": "Nvidia is the standout, not a stand-in for every large stock. Amazon's 200-week dollar-volume average is below its end-2021 level. Tesla's latest 13-week trend is slightly negative. The basket is growing, but the picture is uneven."
      },
      {
        "type": "paragraph",
        "text": "Bitcoin's reported spot volume had an annual matched-session mean of $49.68 billion in 2021. The same measure fell to $20.54 billion in 2023, recovered to $59.79 billion in 2025, and stands at $40.18 billion for 2026 through October 5."
      },
      {
        "type": "paragraph",
        "text": "That 2025 recovery matters. Its matched-session annual mean exceeded 2021 by 20.3%. Calling the entire period a flat line would hide a real cycle."
      },
      {
        "type": "heading",
        "text": "Where did MSTR and IBIT go?"
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-2-matched-channels.png",
        "alt": "Stacked chart of BTC-linked trading channels: spot, selected listed funds, and MSTR shares.",
        "caption": "BTC-linked dollar trading by channel on matched US equity sessions. Gross activity can overlap and is not unique liquidity or net inflows. Source: Yahoo Finance daily history, retrieved October 6, 2026.",
        "width": 2160,
        "height": 1440
      },
      {
        "type": "paragraph",
        "text": "They belong in the picture. Billions of dollars trade through these instruments, and leaving them out understates how BTC-linked markets have grown."
      },
      {
        "type": "paragraph",
        "text": "The scale still matters. Across the latest 200 common US equity sessions, reported BTC spot activity averages $40.23 billion per session. The selected spot-fund panel adds $3.01 billion. MSTR adds $2.89 billion. The gross sum is $46.13 billion per session, 14.7% above spot alone."
      },
      {
        "type": "paragraph",
        "text": "IBIT alone is about $2.20 billion per session within that fund panel. These are all measured on the same dates. Bitcoin continues to trade on excluded weekends and holidays; this comparison deliberately leaves those trades out. It is a matched-calendar comparison, not the entire Bitcoin trading week."
      },
      {
        "type": "paragraph",
        "text": "The new channels have more impact on growth than their current share alone suggests. Gross BTC-linked activity averaged $68.35 billion per matched session in 2025, versus $50.56 billion in 2021. That is 35.2% growth, versus 20.3% for spot alone."
      },
      {
        "type": "paragraph",
        "text": "Even so, adding them does not erase the contrast with Nvidia. On the 200-week measure, they lift the current level by 12.7%. Over the latest thirteen weeks, spot's long average fell 1.29%; the gross BTC-linked average fell 0.45%. The extra channels soften the slowdown."
      },
      {
        "type": "paragraph",
        "text": "This sum needs a careful name: gross BTC-linked trading activity. ETF market makers may hedge in spot, so activity can overlap. MSTR is a corporate equity with leverage, dilution and valuation effects. Neither can be treated as fresh dollars entering Bitcoin. The total is a view of trading channels, not a double-count-free measure of liquidity."
      },
      {
        "type": "heading",
        "text": "Price grew faster than trading"
      },
      {
        "type": "paragraph",
        "text": "Bitcoin's 2021 high in the Yahoo series was about $68,790. The later high was $126,198 in October 2025. There was a substantial post-2021 price rally. I would not call that \"no real bull market.\""
      },
      {
        "type": "paragraph",
        "text": "The more interesting result is volume relative to market capitalization. Using Yahoo price and volume with Coin Metrics circulating supply, average daily reported spot turnover across all calendar days was 5.55% of market cap in 2021. In 2025 it was 2.61%, about 53% lower."
      },
      {
        "type": "paragraph",
        "text": "Average price more than doubled between those years. Dollar volume grew only 12.4% across all calendar days, or 20.3% on matched equity sessions. Trading activity recovered, but did not keep pace with valuation."
      },
      {
        "type": "paragraph",
        "text": "Lower turnover does not automatically mean worse liquidity or weaker adoption. More investors may simply hold. Executable liquidity depends on depth, spreads and slippage, not just how much traded yesterday. Kaiko's research after the ETF launch found improved Bitcoin order-book depth on US venues, even as spread results were mixed."
      },
      {
        "type": "heading",
        "text": "The flip is worth watching. The prediction needs proof."
      },
      {
        "type": "paragraph",
        "text": "A sustained upward turn in the long volume average would be worth paying attention to. It would tell us that recent weekly activity is beating the older activity leaving the window."
      },
      {
        "type": "paragraph",
        "text": "I tested a simple definition: the 200-week average must be above its value thirteen weeks earlier for four consecutive weekly readings. Count the signal only at the fourth reading, and impose a 26-week cooldown."
      },
      {
        "type": "paragraph",
        "text": "There were only three confirmed turns in the matched-session history. After May 12, 2024, Bitcoin gained 69.4% over the next 52 weeks. After December 8, 2024, it lost 10.5%. After June 29, 2025, it lost 44.0%. Returns use Bitcoin's close on the last matched equity session of each week. These are confirmation dates, not dates chosen afterward to match price bottoms."
      },
      {
        "type": "paragraph",
        "text": "Three mixed episodes do not establish a timing signal. These rules were chosen for an exploratory check, not validated out of sample. Changing from full-week Bitcoin volume to matched-session volume also changes the signal dates, another reason to be careful. Yahoo's Bitcoin history begins in September 2014, so the first complete 200-week point arrives only in July 2018. Earlier-cycle turns are missing."
      },
      {
        "type": "paragraph",
        "text": "There is a mechanical trap too. A 200-week average can turn up when a weak old week drops out, even without a sudden pickup in current trading. The latest matched-session spot average remains down over thirteen weeks. One uptick is a thin basis for calling material outperformance."
      },
      {
        "type": "heading",
        "text": "What I want to see next"
      },
      {
        "type": "paragraph",
        "text": "The case I want to make is about market development. For a much larger Bitcoin market, sustained trading activity, more capacity to absorb large orders, and smaller execution costs would be encouraging."
      },
      {
        "type": "paragraph",
        "text": "The 200-week volume profile is one receipt. It belongs beside same-venue order-book depth, spreads, ETF share activity and Bitcoin-specific derivatives data. A rising line would strengthen the case. It would not finish it."
      },
      {
        "type": "paragraph",
        "text": "For now, the evidence says Bitcoin's trading activity grew more slowly than its price and much more slowly than Nvidia's. ETFs and MSTR improve that picture. They do not turn it into the same growth story."
      },
      {
        "type": "heading",
        "text": "Data notes and receipts"
      },
      {
        "type": "paragraph",
        "text": "All market calculations use Yahoo daily bars retrieved October 6, 2026. Daily analysis excludes the partial October 6 bar; weekly analysis ends October 4. Comparison charts use the intersection of actual trading dates for the seven selected equity tickers; BTC weekends and US market holidays are removed. The 200-week calculation averages matched-session weekly sums, not 200 trading sessions. The separate market-cap-turnover comparison uses all calendar days. Equities use split-adjusted Close multiplied by share Volume, a closing-price estimate of dollar turnover rather than exact trade-by-trade notional. Bitcoin's reported Volume is already USD-denominated aggregate spot activity; it is not multiplied by price again."
      },
      {
        "type": "paragraph",
        "text": "The equity basket is AAPL, AMZN, GOOGL, META, MSFT, NVDA and TSLA. It uses seven ticker lines, not every share class. The fund panel is IBIT, FBTC, GBTC, ARKB, BITB, HODL, BRRR, BTCO, EZBC, BTCW and BTC (Grayscale's mini trust). GBTC includes its earlier listed-trust history. MSTR enters on August 11, 2020, its first disclosed Bitcoin treasury purchase. Only actual common equity sessions enter the ecosystem sum. Pre-launch dates contribute zero; after-launch fund session coverage was checked for missing dates. MSTR is excluded before its BTC treasury adoption. New instruments change coverage over time."
      },
      {
        "type": "paragraph",
        "text": "This is not all global BTC-linked trading. Bitcoin derivatives are excluded because a comparable BTC-only daily history was not reconstructed. CoinMarketCap's aggregate coverage and filtering have evolved, so the full historical series should not be treated as a constant set of venues. Stablecoin-quoted pairs are not simply absent: the provider's method converts quote-currency volume to USD. Turnover uses total circulating supply, not free float. The supply archive ends May 23, 2026; annual turnover comparisons above use complete 2021 and 2025 data."
      },
      {
        "type": "paragraph",
        "text": "Data retrieved from Yahoo Finance on October 6, 2026. Yahoo Finance and underlying providers retain data rights; this article does not redistribute raw histories. Research commentary, not a forecast or investment recommendation."
      }
    ],
  },
  {
    slug: "macro-receipts-issue-1",
    title: "Yields up, gold down, Nasdaq at a record",
    date: "October 5, 2026",
    description:
      "Macro Receipts, issue 1. The 10-year closed the week at 5.28% while gold fell 3.7% and the Nasdaq 100 set a record. Plus bitcoin, the week ahead, and one chart worth the time.",
    readingTime: "7 min read",
    tags: ["Macro Receipts", "Bonds", "Gold", "Bitcoin"],
    links: [
      {
        label: "Federal Reserve H.15 (yields)",
        url: "https://www.federalreserve.gov/releases/h15/",
      },
    ],
    body: [
      {
        "type": "paragraph",
        "text": "*Macro Receipts, Issue 1. Week ending Friday, Oct 2, 2026. Bitcoin and weekend news as of Sunday Oct 4.*"
      },
      {
        "type": "paragraph",
        "text": "Welcome to the first Macro Receipts. Every Monday: gold, bonds, bitcoin and US tech, plus one chart worth the time. Every number below is recomputed from the daily data, and the sources are listed at the bottom. This one covers the week ending Friday, Oct 2."
      },
      {
        "type": "paragraph",
        "text": "The short version:"
      },
      {
        "type": "list",
        "items": [
          "The Fed is backing off. September payrolls rose 29,000 against about 90,000 expected, and the odds of an October hike fell to roughly one in five.",
          "Long bonds did not follow. The 10-year closed the week at 5.28%, after touching 5.34% on Thursday, its highest since 2002.",
          "Gold lost 3.7% on the week to $4,162. It is 21.7% below its January 29 closing high.",
          "The Nasdaq 100 closed at a record. The Russell 2000 did not come along.",
          "Bitcoin spent the week between $83,500 and $84,900, then jumped about 2% over the weekend to $86,576."
        ]
      },
      {
        "type": "heading",
        "text": "Scorecard"
      },
      {
        "type": "table",
        "head": [
          "",
          "Last",
          "Change"
        ],
        "rows": [
          [
            "Gold futures",
            "$4,162",
            "Week -3.7%, year to date -4.1%"
          ],
          [
            "10-year Treasury yield",
            "5.28%",
            "Week +9bp, year to date +111bp"
          ],
          [
            "Dollar index",
            "101.93",
            "Week +1.0%, year to date +3.7%"
          ],
          [
            "S&P 500",
            "7,722.72",
            "Week -0.3%, year to date +12.8%"
          ],
          [
            "Nasdaq 100",
            "30,808",
            "Week +0.7%, year to date +22.0%. Record close."
          ],
          [
            "Russell 2000",
            "2,832.90",
            "Week -0.2%, year to date +14.1%"
          ],
          [
            "Bitcoin",
            "$86,576",
            "Up 2.6% vs Sept 26, year to date -1.1%. Sunday evening price."
          ],
          [
            "WTI crude",
            "$91.11",
            "Week -1.4%, year to date +58.7%"
          ]
        ]
      },
      {
        "type": "paragraph",
        "text": "*Friday Oct 2 closes. Week is versus the Sept 25 close, year to date versus the Dec 31 close. Yields in basis points (bp). Bitcoin is the Sunday Oct 4 evening (PT) price versus the Sept 26 close, while everything else is Friday's close. Source: Yahoo Finance daily data.*"
      },
      {
        "type": "heading",
        "text": "Bonds"
      },
      {
        "type": "paragraph",
        "text": "The Fed raised rates in September, its first hike since 2023. Then the jobs report landed: 29,000 new jobs against about 90,000 expected, with July and August revised down by 60,000 combined. Traders cut the odds of an October hike to about 21%, from 26% before the report."
      },
      {
        "type": "paragraph",
        "text": "The 2-year yield, which follows the Fed, did what you would expect. It closed Oct 1 at 4.78%, down from 4.92% on Sept 28. The 10-year went the other way: 5.18% a week ago, 5.28% on Friday. Over the quarter it rose from 4.42% to 5.29%, about 87bp. Reuters calls that the biggest quarterly rise since 1994."
      },
      {
        "type": "paragraph",
        "text": "Look at what is in that 5.24% (Oct 1). The 10-year real yield was 2.88%, so inflation expectations account for only about 2.36%. Lenders want to be paid more to hold ten years of government debt, and weak hiring did not change that. Reuters ties the selloff to the Iran war's push on energy prices and to strained public finances. WTI crude closed Friday at $91.11, up 59% this year."
      },
      {
        "type": "heading",
        "text": "Gold"
      },
      {
        "type": "paragraph",
        "text": "Gold futures closed at $4,162.30, down from $4,321.20 a week earlier. Silver did worse, down 6.6%. The dollar index rose 1.0% on the week and sat near a 17-month high on Thursday, which makes gold dearer for everyone who does not hold dollars."
      },
      {
        "type": "paragraph",
        "text": "There is an actual war on and gold is still falling. My read: this year gold has traded less like fear and more like a bond with no coupon. When a 10-year Treasury pays 2.88% above inflation, a metal that pays nothing has a harder time. The chart below shows how that has played out."
      },
      {
        "type": "heading",
        "text": "Bitcoin"
      },
      {
        "type": "paragraph",
        "text": "Bitcoin traded at $86,576 on Sunday evening (Oct 4, Pacific), up 2.6% from its Sept 26 close and 1.1% below where it started the year. It sits 10.7% under its Jan 14 closing high of $96,929 and 38% above its July 3 close of $62,544. Most of the week was flat, with daily closes between $83,503 and $84,853. The jump came over the weekend."
      },
      {
        "type": "paragraph",
        "text": "US spot bitcoin ETFs took in $82.9 million net for the week, per Farside Investors, even after a large midweek withdrawal. Bitcoin did not trade with yields this week. It sat in a tight range while the 10-year ground higher, and only broke out once the bond market closed."
      },
      {
        "type": "heading",
        "text": "US tech"
      },
      {
        "type": "paragraph",
        "text": "The Nasdaq 100 closed at a record 30,808 on Friday, up 0.7% on the week and 22.0% for the year. The tech sector fund XLK also closed at a record and is up 8.8% in a month. The Nasdaq Composite finished at 27,191, 0.2% under its Sept 22 closing high, after hitting a record intraday. CNBC credits a revival in chip stocks after Micron's results."
      },
      {
        "type": "paragraph",
        "text": "Under the headline it was uneven. Nvidia rose 3.9% on the week to $233.95. Meta fell 3.1% and Apple fell 2.2%. The S&P 500 slipped 0.3% and is 1.0% under its Aug 13 closing high. The Russell 2000 is down 4.1% over the past month and 7.7% under its August high. Tech is carrying the index while the broad market treads water."
      },
      {
        "type": "heading",
        "text": "The chart worth the time"
      },
      {
        "type": "image",
        "src": "/writing/macro-receipts-issue-1-chart.png",
        "alt": "Gold futures and the 10-year Treasury yield, Jan 2 to Oct 2, 2026",
        "caption": "Gold futures and the 10-year Treasury yield, daily closes, Jan 2 to Oct 2, 2026. Source: Yahoo Finance (GC=F, ^TNX); the 10-year matches the Federal Reserve H.15 release through Oct 1.",
        "width": 1600,
        "height": 896
      },
      {
        "type": "paragraph",
        "text": "Gold closed at $5,318 on Jan 29. Since then the 10-year yield has gone from 4.23% to 5.28%, up 105bp, and gold has lost 21.7%. Over 37 non-overlapping five-day windows this year, the correlation between gold's percent change and the yield's change is -0.44. Negative and meaningful, but nowhere near a law."
      },
      {
        "type": "paragraph",
        "text": "It also broke down for a stretch. From July 16 to Sept 3 gold climbed from $3,992 to $4,540 while the 10-year rose from 4.57% to 4.76%. Gold and yields can rise together when the fear trade is strong. Since Sept 3, that trade has lost, and yields have won."
      },
      {
        "type": "heading",
        "text": "This week"
      },
      {
        "type": "list",
        "items": [
          "**Mon, 10:00 ET: ISM services**: September reading. Expected 55.1 versus 55.4 before. Watch prices paid.",
          "**Wed, 1:01 ET: 10-year auction**: Demand at this auction tells you if buyers show up at 5.2% and up.",
          "**Wed, 2:00 ET: Fed minutes**: From the Sept 15-16 meeting, so they predate the jobs report.",
          "**Thu, 1:01 ET: 30-year auction**: Same test, longer. Jobless claims are expected near 200,000.",
          "**Thu and Fri: PepsiCo, Delta**: Earnings season starts quietly. Friday also brings Michigan consumer sentiment."
        ]
      },
      {
        "type": "paragraph",
        "text": "The next Fed decision is Oct 28. Prediction markets put a December hike at roughly 73%, so one weak jobs report has not changed the plan. Mid-October inflation data matters more than anything the Fed says this week."
      },
      {
        "type": "paragraph",
        "text": "One thing from the weekend: CNBC reports at least two more tankers were struck near Oman and in the Strait of Hormuz, and Iran says the strait stays closed until its conditions for ending the war are met. WTI was near $90.65 at the Sunday evening open. Oil is what keeps the yield story alive, so watch it on Monday."
      },
      {
        "type": "heading",
        "text": "The close"
      },
      {
        "type": "paragraph",
        "text": "That is issue one. If something here is wrong, hit reply and tell me. I read every reply, and I fix mistakes in the open. Next Monday: whatever the auctions say about the long end."
      },
      {
        "type": "paragraph",
        "text": "Kumar"
      },
      {
        "type": "heading",
        "text": "Sources and method"
      },
      {
        "type": "list",
        "items": [
          "Prices: Yahoo Finance daily closes, pulled Oct 3, bitcoin and weekend oil refreshed Oct 4. Percent and basis-point changes computed from those closes. Yahoo is an unofficial source.",
          "10-year, 2-year and real yields: Federal Reserve H.15, through Oct 1 (federalreserve.gov/Releases/H15).",
          "Payrolls, hike odds, quarterly yield move, Iran war and oil: Reuters via MarketScreener, Oct 2.",
          "Gold, dollar index and 17-month high: Investing.com, Oct 2. December hike odds: Trestlewire, Oct 3 (prediction markets, not a Fed forecast).",
          "Weekend tanker strikes and Hormuz: CNBC, Oct 4. Bitcoin ETF flows: Farside Investors via Coinspress, Oct 3. Week ahead calendar: investingLive and Seeking Alpha, Oct 2. Tech and chips context: CNBC, Oct 2."
        ]
      },
      {
        "type": "paragraph",
        "text": "*Not investment advice. Charts and numbers are for information only.*"
      }
    ],
  },
  {
    slug: "bitcoin-etf-flows",
    title: "Bitcoin ETF flows: the receipts behind the chart",
    date: "September 20, 2026",
    description:
      "Every week I post the same bitcoin ETF flow chart. Here is where the numbers come from, how each one gets verified, and what two years of flows actually say.",
    readingTime: "4 min read",
    tags: ["Bitcoin", "ETF flows", "Data"],
    links: [
      {
        label: "The chart, as posted on X",
        url: "https://x.com/KumarMiskin/status/2100421222945419645",
      },
      {
        label: "Code and data behind every number",
        url: "https://github.com/kumar-miskin/btc-macro-analysis",
      },
      {
        label: "Source data: Farside Investors",
        url: "https://farside.co.uk/bitcoin-etf-flow-all-data/",
      },
    ],
    body: [
      {
        type: "paragraph",
        text: "Every week I post the same chart on X: bitcoin ETF flows. The latest one shows $442M of net outflows in the most recent week of data, against $54.8B of cumulative net inflows since the US spot ETFs launched in January 2024. One red week, one very large line. This piece is the receipts behind that chart: where the numbers come from, how each one gets checked before it posts, and what two years of flows actually say.",
      },
      {
        type: "statgrid",
        stats: [
          { value: "$54.8B", label: "Cumulative net inflows since Jan 2024" },
          { value: "-$442M", label: "Most recent week of data" },
          { value: "$62.7B", label: "Peak cumulative, Oct 9, 2025" },
          { value: "86 vs 55", label: "Inflow vs outflow weeks" },
        ],
      },
      { type: "heading", text: "What two years of flows look like" },
      {
        type: "paragraph",
        text: "The top panel is the cumulative line: every dollar of net flow into every US spot bitcoin ETF, added up day by day since launch. It first crossed $50B on July 9, 2025, peaked at $62.7B on October 9, 2025, and sits at $54.8B as of September 16, 2026.",
      },
      {
        type: "image",
        src: "/writing/bitcoin-etf-flows.png",
        alt: "Two-panel chart of US spot bitcoin ETF flows: cumulative net inflows since January 2024 on top, weekly net flows below.",
        caption:
          "Cumulative (top) and weekly (bottom) net flows for all US spot bitcoin ETFs, through September 16, 2026. Source: Farside Investors.",
      },
      {
        type: "paragraph",
        text: "The bottom panel is the same data week by week. Out of 141 weeks since launch, 86 were inflow weeks and 55 were outflow weeks. The best week brought in $3.35B (November 24, 2024). The worst lost $2.62B (March 2, 2025). A $400M red week looks dramatic on a timeline. On this chart it is a normal week.",
      },
      {
        type: "paragraph",
        text: "2026 has been the choppiest stretch so far: 19 inflow weeks, 19 outflow weeks, about -$1.8B net year to date. The easy one-way bid from 2024 and early 2025 is gone, and weekly prints now swing both ways.",
      },
      { type: "heading", text: "How every number gets checked" },
      {
        type: "paragraph",
        text: "The source is the daily flow table that Farside Investors publishes for each US spot bitcoin ETF. A parser pulls that table into a daily CSV, sums the funds into a total per day, aggregates days into weeks, and builds the cumulative path from the daily totals. The code and the data live in a public repo, one folder per chart, so any number I post can be recomputed from scratch.",
      },
      {
        type: "paragraph",
        text: "The check is the part I care about most. Before anything posts, a script recomputes each claim directly from the committed daily CSV: every weekly total and the full cumulative path, date by date, not just the final value. If an edit to a derived file would make a posted claim wrong, the build fails in CI. It also warns when a number rests on a partial week or a day where some funds have not reported yet, because Farside marks those days provisional.",
      },
      {
        type: "paragraph",
        text: "If you want to audit the work, clone the repo, run the tests and the verification script, and you get the same numbers I post. That is the point of putting the pipeline in public: the chart is the opinion, the repo is the receipt.",
      },
      { type: "heading", text: "How I read it" },
      {
        type: "paragraph",
        text: "Weekly flows are noisy. The cumulative line is what I watch: is the marginal ETF buyer still accumulating? Through 2024 and most of 2025 the answer was an unambiguous yes. In 2026 the honest answer is no, not on net. The line has given back roughly $8B from the October 2025 peak and has moved sideways between about $51B and $58B all year.",
      },
      {
        type: "paragraph",
        text: "That read matters more than any single green or red week. When the cumulative line starts making new highs again, the flow regime has changed. Until then I expect more of what 2026 has delivered: sharp up weeks, sharp down weeks, and a line that goes nowhere fast. I will keep posting the chart every week either way, from the same checked pipeline.",
      },
    ],
  },
];
