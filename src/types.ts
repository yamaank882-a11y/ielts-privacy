export interface PolicySubSection {
  id: string;
  title: string;
  content: string[];
  callout?: {
    type: 'info' | 'important' | 'security' | 'tip';
    title: string;
    text: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
  bulletPoints?: string[];
  badge?: 'Required' | 'Optional' | 'Automated' | 'User Controlled';
}

export interface PolicySection {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  summary: string;
  subsections: PolicySubSection[];
  tags: string[];
}

export interface QuickSummaryPoint {
  iconName: string;
  title: string;
  description: string;
  highlight: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'AI & Data' | 'Account & Deletion' | 'Security' | 'Rights';
}
