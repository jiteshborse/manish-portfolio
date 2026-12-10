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

export const PORTFOLIO_DATA = {
  identity: {
    name: 'MANISH BORSE',
    displayName: 'Manish Borse',
    monogram: 'MB',
    title: 'PROP TRADER | FOREX • GOLD • FUTURES',
    shortRole: 'Prop Trader | Forex • Gold • Futures',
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
    xHandle: '@mani_flipster',
    xUrl: 'https://x.com/mani_flipster?s=11',
    portraitUrl: '', // Replace with a portrait image URL or imported asset when available
  },

  navigation: [
    { id: 'hero', index: '01', label: 'Overview' },
    { id: 'about', index: '02', label: 'About' },
    { id: 'specialization', index: '03', label: 'Specialization' },
    { id: 'methodology', index: '04', label: 'Methodology' },
    { id: 'experience', index: '05', label: 'Track Record' },
    { id: 'contact', index: '06', label: 'Contact' },
  ] satisfies NavItem[],

  about: {
    sectionIndex: '02',
    eyebrow: 'TRADER PROFILE',
    title: 'Disciplined discretionary execution grounded in structure and liquidity.',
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
      { label: 'Ecosystem Background', value: '4+ Years Crypto & Web3' },
    ],
  },

  specialization: {
    sectionIndex: '03',
    eyebrow: 'TRADING SPECIALIZATION',
    title: 'Core markets, execution framework, and technical focus.',
    subtitle:
      'Every instrument and timeframe is selected for liquidity depth, clean structural delivery, and repeatable intraday precision.',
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
        focus: 'Precision entry refinement inside key FVG and Order Block zones following CHOCH confirmation.',
      },
      {
        code: 'M5',
        label: '5-Minute Structure',
        role: 'Intraday Confirmation',
        focus: 'Validating Break of Structure (BOS), displacement, and internal liquidity sweeps.',
      },
      {
        code: 'M15',
        label: '15-Minute Context',
        role: 'Session Bias & Liquidity',
        focus: 'Mapping intraday supply/demand zones, session highs/lows, and directional narrative.',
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
  },

  methodology: {
    sectionIndex: '04',
    eyebrow: 'TRADING STRATEGY & METHODOLOGY',
    title: 'A three-stage process built for patience and repeatability.',
    subtitle:
      'From top-down structural mapping to disciplined MT5 execution and strict capital protection.',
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
    eyebrow: 'RISK, PROP EXPOSURE & BACKGROUND',
    title: 'Capital preservation, funded-account discipline, and Web3 execution.',
    subtitle:
      'Structured around funded-account risk parameters alongside four years of operational experience in Web3 growth and partnerships.',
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
          detail: 'Contributed to scaling a Web3 community',
        },
        {
          value: '31+',
          label: 'Collaborations Supported',
          detail: 'Cross-project partnerships and digital engagement',
        },
      ] satisfies Web3Stat[],
      capabilities: [
        'Community Management',
        'Marketing & Growth',
        'Partnerships',
        'Customer Support',
        'Project Operations',
      ],
      projects: [
        'GreenLand NFT LTD',
        'Knightmonster',
        'AAX Crypto Exchange',
        'RedotPay',
        'RedKite',
        'TokYo',
        'Point Network',
        'Celia Finance',
        'XgO Wallet',
      ],
      projectsNote:
        'Previous project exposure across community, growth, and ecosystem collaboration—listed strictly for background context without implying formal employment or endorsement.',
    },
  },

  contact: {
    sectionIndex: '06',
    eyebrow: 'CONTACT & PROFESSIONAL LINKS',
    title: 'Open to prop-trading discussions, market collaboration, and Web3 growth inquiries.',
    subtitle:
      'Direct communication for funded-trading opportunities, market analysis discussions, or ecosystem partnerships.',
    interests: [
      'Forex and Gold Trading',
      'Futures Markets',
      'Proprietary Trading',
      'Smart Money Concepts',
      'Crypto and Web3 Ecosystem',
    ],
    disclaimer:
      'Trading financial markets involves substantial risk. Past performance does not guarantee future results. Any performance information presented in this portfolio should be supported by authentic account records and clearly identified by account type and reporting period.',
    copyright: `© ${new Date().getFullYear()} Manish Borse. All rights reserved.`,
  },
} as const
