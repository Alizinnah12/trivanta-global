export type PortfolioCategory = 'all' | 'ecommerce' | 'technology' | 'future';

export type ContactTopic =
  | 'General enquiry'
  | 'Business partnership'
  | 'E-commerce'
  | 'Technology & MenuPilot'
  | 'Future venture';

export interface VentureDetail {
  id: string;
  name: string;
  division: string;
  category: Exclude<PortfolioCategory, 'all'>;
  regionOrScope: string;
  statusLabel: string;
  summary: string;
  focusPoints: string[];
  enquiryTopic: ContactTopic;
}

export interface PortfolioDivision {
  id: Exclude<PortfolioCategory, 'all'>;
  index: string;
  title: string;
  statusLabel: string;
  description: string;
  summaryRegion: string;
  ventures: VentureDetail[];
}

export const PORTFOLIO_INDEX_ITEMS: Array<{
  index: string;
  category: Exclude<PortfolioCategory, 'all'>;
  label: string;
  descriptor: string;
  targetSection: 'businesses' | 'vision';
}> = [
  {
    index: '01',
    category: 'ecommerce',
    label: 'E-commerce',
    descriptor: 'VANTEZa',
    targetSection: 'businesses',
  },
  {
    index: '02',
    category: 'technology',
    label: 'Technology',
    descriptor: 'MenuPilot',
    targetSection: 'businesses',
  },
  {
    index: '03',
    category: 'future',
    label: 'Future Ventures',
    descriptor: 'New Opportunities',
    targetSection: 'vision',
  },
];

export const PRINCIPLES = [
  {
    title: 'Entrepreneurial thinking',
    detail: 'Building with purpose',
  },
  {
    title: 'Connected markets',
    detail: 'Thinking beyond borders',
  },
  {
    title: 'Innovation-led',
    detail: 'Embracing better solutions',
  },
  {
    title: 'Long-term growth',
    detail: 'Creating lasting value',
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Innovation',
    description: 'Seeking practical, thoughtful ways to solve business challenges.',
  },
  {
    index: '02',
    title: 'Integrity',
    description: 'Building trust through responsible decisions and clear communication.',
  },
  {
    index: '03',
    title: 'Growth',
    description: 'Creating opportunities for brands, partners and the communities they serve.',
  },
];

export const CONTACT_TOPICS: ContactTopic[] = [
  'General enquiry',
  'Business partnership',
  'E-commerce',
  'Technology & MenuPilot',
  'Future venture',
];

export const FUTURE_VENTURE_DETAIL: VentureDetail = {
  id: 'future-ventures',
  name: 'Future Ventures',
  division: 'Strategic Exploration',
  category: 'future',
  regionOrScope: 'Emerging sectors · Open horizon',
  statusLabel: 'In development',
  summary:
    'Exploring new businesses and strategic opportunities across emerging sectors. New ventures will be introduced as they are developed and ready to serve their markets.',
  focusPoints: [
    'Evaluating practical market gaps with long-term relevance',
    'Building partnerships with operators, founders, and suppliers',
    'Launching independent brands grounded in clear customer value',
  ],
  enquiryTopic: 'Future venture',
};

export const PORTFOLIO_DIVISIONS: PortfolioDivision[] = [
  {
    id: 'ecommerce',
    index: '01',
    title: 'E-commerce',
    statusLabel: 'Active brands',
    description: 'Digital commerce brands serving customers across markets.',
    summaryRegion: 'Bangladesh · United Arab Emirates',
    ventures: [
      {
        id: 'vanteza-bd',
        name: 'VANTEZa BD',
        division: 'E-commerce',
        category: 'ecommerce',
        regionOrScope: 'Bangladesh · E-commerce',
        statusLabel: 'Active brand',
        summary:
          'A customer-focused digital commerce brand serving the Bangladesh market with a focus on accessible online shopping and reliable fulfillment.',
        focusPoints: [
          'Direct-to-customer digital storefront operations in Bangladesh',
          'Market-specific product curation and customer care',
          'Built within the Trivanta Global group vision for sustainable growth',
        ],
        enquiryTopic: 'E-commerce',
      },
      {
        id: 'vanteza-uae',
        name: 'VANTEZa UAE',
        division: 'E-commerce',
        category: 'ecommerce',
        regionOrScope: 'United Arab Emirates · E-commerce',
        statusLabel: 'Active brand',
        summary:
          'Expanding the VANTEZa digital commerce presence into the United Arab Emirates, connecting cross-market experience with local customer expectations.',
        focusPoints: [
          'Digital commerce operations tailored for UAE customers',
          'Shared brand standards with regional market responsiveness',
          'Positioning for cross-border commerce collaboration',
        ],
        enquiryTopic: 'E-commerce',
      },
    ],
  },
  {
    id: 'technology',
    index: '02',
    title: 'Technology & Software',
    statusLabel: 'Active products',
    description: 'Digital products and business tools designed to simplify operations.',
    summaryRegion: 'Hospitality · Procurement',
    ventures: [
      {
        id: 'menupilot',
        name: 'MenuPilot',
        division: 'Technology & Software',
        category: 'technology',
        regionOrScope: 'Restaurant Management System',
        statusLabel: 'Active product',
        summary:
          'A restaurant management software platform created to bring clarity and practical digital workflows to everyday food-service operations.',
        focusPoints: [
          'Built to streamline day-to-day restaurant management workflows',
          'Focused on usability for operators, teams, and growing venues',
          'Designed as a scalable software product under Trivanta Global',
        ],
        enquiryTopic: 'Technology & MenuPilot',
      },
      {
        id: 'menupilot-procurement',
        name: 'MenuPilot Central Procurement',
        division: 'Technology & Software',
        category: 'technology',
        regionOrScope: 'Restaurant & Supplier Procurement Network',
        statusLabel: 'Active product',
        summary:
          'A procurement network connecting restaurants and suppliers through structured digital coordination for more dependable sourcing.',
        focusPoints: [
          'Links restaurants and suppliers across a unified procurement workflow',
          'Reduces friction in sourcing, coordination, and recurring orders',
          'Complements MenuPilot with supply-side operational visibility',
        ],
        enquiryTopic: 'Technology & MenuPilot',
      },
    ],
  },
];

export const ALL_FILTER_TABS: Array<{ id: PortfolioCategory; label: string }> = [
  { id: 'all', label: 'All Ventures' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'technology', label: 'Technology' },
  { id: 'future', label: 'Future Ventures' },
];
