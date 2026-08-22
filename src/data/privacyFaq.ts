import { FaqItem } from '../types';

export const PRIVACY_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'AI & Data',
    question: 'Are my IELTS speaking recordings listened to by human reviewers?',
    answer: 'No. Your speaking practice recordings are processed automatically by speech-to-text algorithms and AI scoring models to calculate your fluency, pronunciation, and lexical scores. No human employees or contractors listen to your private practice audio unless you explicitly flag a recording and request manual technical support review.'
  },
  {
    id: 'faq-2',
    category: 'AI & Data',
    question: 'Does IELTS AI Coach sell my essays or practice data to third parties?',
    answer: 'Never. KorvenzaTech does not sell, rent, monetize, or trade your personal data, essays, mock exam scores, or voice recordings to any third-party advertisers, data aggregators, or brokers.'
  },
  {
    id: 'faq-3',
    category: 'Account & Deletion',
    question: 'How do I permanently delete my account and all IELTS practice history?',
    answer: 'You can delete your account instantly through the app by visiting Settings > Privacy & Data Management > Permanently Delete Account. Alternatively, email support@korvenzatech.com with the subject "Data Deletion Request". Upon confirmation, your account and all associated recordings and essays are permanently erased from active databases.'
  },
  {
    id: 'faq-4',
    category: 'AI & Data',
    question: 'Are the AI predicted band scores considered official IELTS scores?',
    answer: 'No. IELTS AI Coach provides simulated diagnostic estimates and feedback calibrated to the official IELTS assessment rubrics to help you prepare effectively. Official IELTS test scores can only be awarded by IDP, British Council, or Cambridge English Language Assessment at an accredited test center.'
  },
  {
    id: 'faq-5',
    category: 'Security',
    question: 'How is my data protected during transmission and storage?',
    answer: 'All communications between your browser and our servers are encrypted via HTTPS (TLS 1.3). In addition, stored learning records and audio files on our cloud servers are encrypted at rest using AES-256 standards with strict access controls.'
  },
  {
    id: 'faq-6',
    category: 'Rights',
    question: 'Can I export my past essays and feedback to my personal computer?',
    answer: 'Yes! You have full rights to data portability. You can export your completed essays, feedback reports, and band history directly through your study dashboard or by sending a request to support@korvenzatech.com.'
  }
];
