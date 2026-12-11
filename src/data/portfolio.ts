export interface NavItem {
  id: string
  index: string
  label: string
}

export interface MarketItem {
  name: string
  ticker: string
  category: string
  description: string
  accent: 'emerald' | 'gold' | 'neutral'
  ribbon?: string
}

export interface TimeframeItem {
  code: string
  label: string
  role: string
  focus: string
}

export interface MethodologyStage {
  key: 'A' | 'B' | 'C'
  step: string
  title: string
  subtitle: string
  items?: string[]
  quote?: string
  pillars?: string[]
}

export interface Web3Stat {
  value: string
  label: string
  detail: string
}

export interface WorkHistoryItem {
  period: string
  company: string
  role: string
  bullets: string[]
}

export interface StampItem {
  id: string
  label: string
  code: string
  src: string
}

export interface AmaItem {
  question: string
  answer: string
}

export const PORTFOLIO_DATA = {
  identity: {
    name: 'MANISH BORSE',
    displayName: 'Manish Borse',
    lowercaseName: 'manish borse',
    monogram: 'm.',
    shortMonogram: 'MB',
    title: 'PROP TRADER | FOREX • GOLD • FUTURES',
    shortRole: 'prop trader · forex · gold · futures',
    location: 'nashik, india · global sessions',
    cityLabel: 'nashik, india',
    intro:
      'Discretionary trader specializing in price action, liquidity-based trading and Smart Money Concepts. Focused on disciplined execution, structured risk management and consistency in funded trading environments.',
    tags: [
      'Forex',
      'Gold (XAUUSD)',
      'Futures',
      'Smart Money Concepts',
      'Prop Trading',
    ],
    email: 'borsemanish121@gmail.com',
    secondaryEmail: 'manidpatil8083@gmail.com',
    phone: '+91 93221 14156',
    resumePdfUrl: '/Manish_Borse_Resume.pdf',
    xHandle: '@mani_flipster',
    xUrl: 'https://x.com/mani_flipster?s=11',
    bannerVideoWebm: '/media/banner/banner.webm',
    bannerVideoMp4: '/media/banner/banner.mp4',
    bannerPoster: '/media/banner/poster.jpg',
    particleAvatar: '/media/profile-ascii.jpg',
    footerLeftCharacter: '/media/footer/miyamura.jpg',
    footerRightCharacter: '/media/footer/hori.jpg',
  },

  ama: [
    {
      question: 'what markets do you focus on?',
      answer:
        'primarily forex majors and gold (xauusd), with practical exposure to futures and funded-account structures.',
    },
    {
      question: 'how do you approach trade setups?',
      answer:
        'top-down smc: map liquidity sweeps, supply/demand, order blocks and fvgs, then wait for bos/choch confirmation on m15, m5 or m1.',
    },
    {
      question: 'what is your core trading rule?',
      answer:
        'structured setups, defined stop-loss, controlled exposure, and avoiding unnecessary trades to protect account equity.',
    },
    {
      question: 'what is your web3 background?',
      answer:
        '4+ years across community operations, growth and partnerships—scaling 120k+ followers, 31+ collabs, and resolving 1,000+ user queries.',
    },
  ] satisfies AmaItem[],

  navigation: [
    { id: 'hero', index: '01', label: 'overview' },
    { id: 'about', index: '02', label: 'about' },
    { id: 'specialization', index: '03', label: 'markets' },
    { id: 'methodology', index: '04', label: 'methodology' },
    { id: 'experience', index: '05', label: 'experience' },
    { id: 'contact', index: '06', label: 'say hi' },
  ] satisfies NavItem[],

  about: {
    sectionIndex: '02',
    eyebrow: 'TRADER PROFILE',
    title: 'about',
    subtitle: 'Discretionary execution grounded in structure, liquidity, and Web3 operations.',
    paragraphs: [
      "I'm Manish Borse, a discretionary trader specializing in Forex and Gold (XAUUSD), with practical exposure to futures and proprietary trading environments.",
      'My trading approach is based on price action, Smart Money Concepts (SMC), liquidity, market structure and Fair Value Gaps (FVG). I primarily focus on scalping and intraday trading, using lower timeframes to identify structured trading opportunities.',
      'I believe successful trading is built on patience, disciplined execution, capital preservation and consistent risk management.',
      'Alongside trading, I bring over four years of experience in the Crypto and Web3 ecosystem, covering community operations, project growth, partnerships and digital engagement.',
    ],
    attributes: [
      { label: 'Approach', value: 'Discretionary SMC & Price Action' },
      { label: 'Primary Focus', value: 'Forex & Gold (XAUUSD)' },
      { label: 'Session Style', value: 'Scalping & Intraday' },
      { label: 'Location & Background', value: 'Nashik, India · 4+ Years Web3' },
    ],
  },

  specialization: {
    sectionIndex: '03',
    eyebrow: 'TRADING SPECIALIZATION',
    title: 'markets & skills',
    subtitle:
      'Core instruments, lower-timeframe execution framework, MT5 workflow, and ecosystem capabilities.',
    primaryMarkets: [
      {
        name: 'Forex',
        ticker: 'FX MAJORS',
        category: 'Currency Markets',
        description:
          'Session-driven liquidity sweeps, structural shifts, and intraday order-flow alignment across liquid currency pairs.',
        accent: 'emerald',
      },
      {
        name: 'Gold (XAUUSD)',
        ticker: 'XAUUSD',
        category: 'Precious Metals',
        description:
          'Primary intraday focus targeting clean Fair Value Gaps, stop runs around key highs/lows, and institutional order blocks.',
        accent: 'gold',
        ribbon: 'primary focus',
      },
      {
        name: 'Futures',
        ticker: 'FUTURES',
        category: 'Funded & Index Exposure',
        description:
          'Practical exposure to futures contracts and funded-account rule structures requiring strict drawdown control.',
        accent: 'neutral',
      },
    ] satisfies MarketItem[],
    tradingStyles: [
      {
        name: 'Scalping',
        detail:
          'Precision lower-timeframe execution capturing structured liquidity reactions with tight, predefined invalidation.',
      },
      {
        name: 'Intraday Trading',
        detail:
          'Capturing directional session moves from higher-timeframe bias down to lower-timeframe entry confirmation.',
      },
    ],
    timeframes: [
      {
        code: 'M1',
        label: '1-Minute Execution',
        role: 'Micro-Structure & Entry',
        focus:
          'Precision entry refinement inside key FVG and Order Block zones following CHOCH confirmation.',
      },
      {
        code: 'M5',
        label: '5-Minute Structure',
        role: 'Intraday Confirmation',
        focus:
          'Validating Break of Structure (BOS), displacement, and internal liquidity sweeps.',
      },
      {
        code: 'M15',
        label: '15-Minute Context',
        role: 'Session Bias & Liquidity',
        focus:
          'Mapping intraday supply/demand zones, session highs/lows, and directional narrative.',
      },
    ] satisfies TimeframeItem[],
    platform: {
      name: 'MetaTrader 5 (MT5)',
      tag: 'EXECUTION PLATFORM',
      description:
        'Primary platform for multi-timeframe charting, structured order placement, predefined stop-loss/take-profit management, and post-trade review.',
    },
    technicalSkills: [
      {
        name: 'Smart Money Concepts (SMC)',
        code: 'SMC',
        detail: 'Institutional liquidity & structural delivery framework',
      },
      {
        name: 'Liquidity Analysis',
        code: 'LIQ',
        detail: 'Mapping resting buy-side and sell-side liquidity pools',
      },
      {
        name: 'Market Structure',
        code: 'MS',
        detail: 'Directional order flow, swing points, and range integrity',
      },
      {
        name: 'Fair Value Gaps (FVG)',
        code: 'FVG',
        detail: 'Imbalance zones formed during aggressive displacement',
      },
      {
        name: 'Order Blocks',
        code: 'OB',
        detail: 'Origin zones of institutional sponsorship and reaction',
      },
      {
        name: 'Break of Structure (BOS)',
        code: 'BOS',
        detail: 'Trend continuation validation across execution timeframes',
      },
      {
        name: 'Change of Character (CHOCH)',
        code: 'CHOCH',
        detail: 'Early structural shift signaling potential reversal',
      },
      {
        name: 'Price Action Analysis',
        code: 'PA',
        detail: 'Clean candlestick behavior without lagging indicator clutter',
      },
    ],
    // Unique operational & community skills extracted from the attached PDF dataset
    ecosystemSkills: [
      'Customer Support & Client Handling',
      'Community Management (Telegram, Discord, Twitter/X)',
      'Communication Skills (Written & Verbal)',
      'User Onboarding & Assistance',
      'Crypto & Blockchain Industry Knowledge',
      'Smart Contract Support & Deployment Assistance',
    ],
  },

  methodology: {
    sectionIndex: '04',
    eyebrow: 'TRADING STRATEGY & METHODOLOGY',
    title: 'methodology',
    subtitle:
      'A three-stage process built for patience and repeatability—from top-down structural mapping to disciplined MT5 execution.',
    stages: [
      {
        key: 'A',
        step: 'STAGE 01',
        title: 'Market Analysis',
        subtitle: 'Context, Liquidity & Structural Mapping',
        items: [
          'Identify overall market direction and structure.',
          'Analyze liquidity levels and potential liquidity sweeps.',
          'Identify important supply and demand zones.',
          'Study Fair Value Gaps and Order Blocks.',
          'Look for BOS and CHOCH confirmations.',
        ],
      },
      {
        key: 'B',
        step: 'STAGE 02',
        title: 'Trade Execution',
        subtitle: 'Confirmation, Risk Definition & Review',
        items: [
          'Identify potential high-probability setups.',
          'Wait for market-structure confirmation.',
          'Define entry, stop-loss and take-profit levels.',
          'Execute trades through MetaTrader 5.',
          'Review trade execution and outcomes.',
        ],
      },
      {
        key: 'C',
        step: 'STAGE 03',
        title: 'Trading Philosophy',
        subtitle: 'Selectivity & Controlled Exposure',
        quote:
          'My primary focus is on structured setups, controlled exposure and avoiding unnecessary trades.',
        pillars: [
          'Structured setups over forced participation',
          'Controlled exposure on every position',
          'Patience to sit out low-clarity conditions',
        ],
      },
    ] satisfies MethodologyStage[],
  },

  experience: {
    sectionIndex: '05',
    eyebrow: 'RISK, PROP EXPOSURE & WORK HISTORY',
    title: 'track record & experience',
    subtitle:
      'Capital preservation, funded-account discipline, and chronological Web3 community & operations roles.',
    payoutHighlight: {
      badge: 'VERIFIED PAYOUT HIGHLIGHT',
      amount: '$282',
      firm: 'MyFundedFutures (MFFU)',
      note: 'Payout confirmation available upon request.',
      disclaimerNote:
        'Presented as a verified milestone in a funded futures environment—not as a guarantee of trading performance.',
    },
    riskManagement: [
      'Drawdown management',
      'Position sizing and controlled exposure',
      'Defined stop-loss placement',
      'Account equity protection',
      'Consistency requirements',
      'Prop-firm rule compliance',
      'Payout-cycle discipline',
    ],
    propFirms: [
      'MyFundedFutures (MFFU)',
      'TradeSetGo',
      'Equity Edge',
      'Instant Funding',
      'Funded Squad',
    ],
    professionalHighlights: [
      'Forex and Gold personal and prop-firm trading.',
      'Practical exposure to futures and funded-account structures.',
      'Experience navigating evaluation and instant funding models.',
      'Experience with MT5 charting and trade execution.',
    ],
    web3: {
      summary:
        '4+ years of experience in the Crypto and Web3 ecosystem across community management, marketing, growth, customer support, and project operations.',
      stats: [
        {
          value: '4+',
          label: 'Years in Crypto & Web3',
          detail: 'Ecosystem operations, growth, and community strategy',
        },
        {
          value: '120,000+',
          label: 'Community Growth',
          detail: 'Grew Twitter community to 120K+ followers',
        },
        {
          value: '31+',
          label: 'Collaborations Supported',
          detail: 'Cross-project crypto/NFT partnerships',
        },
        {
          value: '1,000+',
          label: 'User Queries Resolved',
          detail: 'Telegram, Discord, and exchange support',
        },
      ] satisfies Web3Stat[],
      capabilities: [
        'Community Management',
        'Marketing & Growth',
        'Partnerships',
        'Customer Support',
        'Project Operations',
      ],
      // Chronological work history uniquely extracted from the attached PDF dataset
      workHistory: [
        {
          period: '2025-01 – 2025-09',
          company: 'RedotPay',
          role: 'Community Moderator · Remote',
          bullets: [
            'Managed and moderated community channels (Telegram, Discord, Twitter/X) ensuring smooth communication.',
            'Provided customer support by resolving user queries related to payments, transactions, and platform usage.',
            'Assisted users with onboarding, account issues, and troubleshooting.',
            'Maintained a secure and positive community by handling spam, scams, and conflicts.',
          ],
        },
        {
          period: '2023-12 – 2024-04',
          company: 'AAX Crypto Exchange (Closed)',
          role: 'Community Moderator · Remote',
          bullets: [
            'Ensured compliance with community guidelines and maintained a safe, spam-free environment.',
            'Assisted users during technical issues and escalated complex cases to internal teams.',
            'Supported user onboarding by guiding new users on platform features and processes.',
            'Helped improve user engagement and retention through active communication and updates.',
          ],
        },
        {
          period: '2022-09 – 2023-11',
          company: 'GreenLandNFT LTD',
          role: 'Community Moderator | Marketing Manager · Remote',
          bullets: [
            'Managed and moderated large-scale NFT/crypto community across Twitter (X), Telegram, and Discord.',
            'Grew Twitter community to 120K+ followers and established 31+ collaborations and partnerships.',
            'Led marketing campaigns and community-building strategies to drive organic growth.',
          ],
        },
        {
          period: '2021-04 – 2022-08',
          company: 'Knightmonster',
          role: 'Operations Lead / Deputy CEO, Community Moderator · Remote',
          bullets: [
            'Handled user queries, complaints, and onboarding—improving customer satisfaction and engagement.',
            'Assisted in smart contract development and deployment, ensuring accuracy and functionality.',
            'Supported project leadership as DCEO, contributing to decision-making, operations, and strategic planning.',
            'Collaborated on marketing campaigns, announcements, and monitored community trends and feedback.',
          ],
        },
        {
          period: '2019-04 – 2020-03',
          company: 'Bitlantis LLC',
          role: 'Community Moderator · Remote',
          bullets: [
            'Moderated community discussions on Telegram.',
            'Facilitated smooth communication within the community.',
          ],
        },
      ] satisfies WorkHistoryItem[],
      // Additional projects already on site (kept unchanged)
      additionalProjects: [
        'RedKite',
        'TokYo',
        'Point Network',
        'Celia Finance',
        'XgO Wallet',
      ],
      projectsNote:
        'Listed strictly for background context across trading, community moderation, and Web3 collaborations—no formal endorsement implied.',
    },
  },

  contact: {
    sectionIndex: '06',
    eyebrow: 'CONTACT & PROFESSIONAL LINKS',
    title: 'say hi',
    subtitle:
      'Open to prop-trading discussions, market collaboration, or Web3 community & growth inquiries. Email directly or pick a stamp to send a postcard.',
    interests: [
      'Forex and Gold Trading',
      'Futures Markets',
      'Proprietary Trading',
      'Smart Money Concepts',
      'Crypto and Web3 Ecosystem',
    ],
    stamps: [
      { id: 'spidey', label: 'SPIDEY', code: '₹5', src: '/media/stamps/spidey.jpg' },
      { id: 'batman', label: 'BATMAN', code: '₹10', src: '/media/stamps/batman.jpg' },
      { id: 'harry', label: 'HARRY', code: '₹15', src: '/media/stamps/harry.jpg' },
      { id: 'kakashi', label: 'KAKASHI', code: '₹2', src: '/media/stamps/kakashi.jpg' },
      { id: 'luffy', label: 'LUFFY', code: '₹25', src: '/media/stamps/luffy.jpg' },
      { id: 'killua', label: 'KILLUA', code: '₹8', src: '/media/stamps/killua.jpg' },
    ] satisfies StampItem[],
    disclaimer:
      'Trading financial markets involves substantial risk. Past performance does not guarantee future results. Any performance information presented in this portfolio should be supported by authentic account records and clearly identified by account type and reporting period.',
    copyright: `© ${new Date().getFullYear()} manish borse`,
  },

  resume: {
    subtitle:
      'Crypto Community & Marketing ⋄ Prop Trader (Forex · Gold · Futures)',
    summary:
      'Crypto and Web3 professional with experience since 2019 in community management, customer support, marketing and project operations, combined with active discretionary trading in Forex, Gold (XAUUSD) and futures in funded prop-firm environments.',
    skillsTable: [
      {
        category: 'Community',
        items:
          'Telegram, Discord, Twitter/X management, Moderation, Spam/Scam Control',
      },
      {
        category: 'Marketing',
        items:
          'Community Growth, Marketing Campaigns, Partnerships, Digital Content',
      },
      {
        category: 'Support',
        items:
          'Customer Support, Client Handling, User Onboarding, Troubleshooting',
      },
      {
        category: 'Trading',
        items:
          'Forex, XAUUSD, Futures, Smart Money Concepts, Liquidity, BOS/CHOCH, FVGs',
      },
      {
        category: 'Risk',
        items:
          'Drawdown Management, Prop-Firm Rule Compliance, Payout-Cycle Planning',
      },
      {
        category: 'Tools',
        items: 'MetaTrader 5 (MT5), Telegram, Discord, Twitter/X',
      },
      {
        category: 'Crypto',
        items:
          'Web3 Ecosystem, NFT Projects, Exchanges & Payments, Smart Contract Support',
      },
    ],
    tradingExperience: {
      role: 'Forex, Gold & Futures Trader',
      context: 'Personal & Prop-Firm Trading',
      propFirms:
        'Prop Firms: MyFundedFutures (MFFU), TradeSetGo, Equity Edge, Instant Funding, Funded Squad',
      bullets: [
        'Scalps and trades intraday on Forex and XAUUSD (M1–M15) using liquidity sweeps, order blocks, FVGs, BOS and CHOCH.',
        'Executes on MetaTrader 5 with defined entries, stop-loss placement, and trades within drawdown, consistency and payout rules.',
      ],
    },
    achievements: [
      {
        label: 'Community Growth',
        text: "Grew a Web3 project's Twitter/X community to 120K+ followers and built 31+ partnerships.",
      },
      {
        label: 'User Support',
        text: 'Resolved 1,000+ user queries across Telegram, Discord and exchange platforms.',
      },
      {
        label: 'Funded Trading',
        text: 'Received a $282 payout from MyFundedFutures (MFFU); confirmation available on request.',
      },
      {
        label: 'Additional Projects',
        text: 'RedKite, TokYo, Point Network, Celia Finance and XgO Wallet.',
      },
    ],
  },
} as const
