import { PolicySection } from '../types';

export const APP_METADATA = {
  appName: 'IELTS AI Coach',
  companyName: 'KorvenzaTech',
  website: 'https://korvenzatech.com',
  contactEmail: 'support@korvenzatech.com',
  effectiveDate: 'August 22, 2026',
  lastUpdated: 'August 22, 2026',
  version: '2.4.0',
};

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    number: 1,
    title: '1. Introduction',
    shortTitle: 'Introduction',
    summary: 'Overview of IELTS AI Coach, KorvenzaTech\'s commitment to privacy, and the scope of this policy.',
    tags: ['overview', 'scope', 'korvenzatech', 'ielts ai coach', 'terms', 'privacy commitment'],
    subsections: [
      {
        id: 'intro-scope',
        title: '1.1 Scope and Purpose',
        content: [
          'Welcome to IELTS AI Coach, an intelligent language exam preparation platform engineered and operated by KorvenzaTech ("we", "us", "our", or "KorvenzaTech"). We are committed to protecting the privacy, security, and integrity of your personal information while empowering your IELTS study journey.',
          'This Privacy Policy outlines how we collect, process, store, disclose, and protect personal information when you access or use our web application, mobile applications, AI evaluation engines, and associated digital services (collectively, the "Service").',
          'By creating an account, accessing, or using IELTS AI Coach, you acknowledge that you have read, understood, and agreed to the data practices described in this Privacy Policy. If you do not agree with our practices, please do not use our Service.'
        ],
        callout: {
          type: 'info',
          title: 'Core Privacy Commitment',
          text: 'We never sell your personal data or your IELTS practice essays and voice recordings to third-party data brokers or advertisers. Your inputs exist to help you practice, evaluate, and improve your English language proficiency.'
        }
      },
      {
        id: 'intro-controller',
        title: '1.2 Data Controller Information',
        content: [
          'The entity responsible for processing your personal data under this Privacy Policy is KorvenzaTech.',
          'For any privacy inquiries, data subject access requests, or questions regarding our processing practices, you may contact our dedicated Data Protection team directly at support@korvenzatech.com or visit https://korvenzatech.com.'
        ]
      }
    ]
  },
  {
    id: 'information-we-collect',
    number: 2,
    title: '2. Information We Collect',
    shortTitle: 'Information We Collect',
    summary: 'Clear distinction between data provided directly by you and information collected automatically.',
    tags: ['collection', 'data types', 'voluntary', 'required', 'automatic'],
    subsections: [
      {
        id: 'collect-overview',
        title: '2.1 Principles of Data Collection',
        content: [
          'We adhere to the principle of data minimization: we only request and collect the data strictly required to deliver, secure, and personalize your IELTS learning experience.',
          'We distinguish clearly between Information You Voluntarily Provide (e.g., account details, essays, voice recordings) and Information Collected Automatically (e.g., device analytics, session logs, connection telemetry).'
        ],
        table: {
          headers: ['Data Category', 'Mandatory / Optional', 'Primary Purpose', 'Retention Base'],
          rows: [
            ['Account Identity (Email, Name)', 'Required for Sign-Up', 'Authentication & Account Access', 'Duration of Active Account'],
            ['IELTS Target & Test Date', 'Optional (Recommended)', 'Study Schedule & Score Calibration', 'Duration of Active Account'],
            ['Practice Audio & Transcripts', 'Required for Speaking Modules', 'Pronunciation & Fluency Evaluation', 'User Controlled / Up to 12 Months'],
            ['Practice Essays & Text', 'Required for Writing Modules', 'Grammar, Vocabulary & Cohesion Analysis', 'User Controlled / Up to 12 Months'],
            ['Technical Device Telemetry', 'Automated / Essential', 'Security, Performance & Bug Diagnostics', '90 Days to 12 Months']
          ]
        }
      }
    ]
  },
  {
    id: 'account-profile-info',
    number: 3,
    title: '3. Account and Profile Information',
    shortTitle: 'Account & Profile',
    summary: 'Information collected during registration, profile setup, and subscription management.',
    tags: ['account', 'profile', 'email', 'name', 'password', 'target score', 'academic', 'general training'],
    subsections: [
      {
        id: 'account-reg-data',
        title: '3.1 Registration Details',
        badge: 'Required',
        content: [
          'To establish an account and safeguard your learning progress across sessions, we collect basic credentials:',
          '• Full name or chosen display name: used for personalizing your user dashboard and communication.',
          '• Email address: used for account authentication, password recovery, important service alerts, and administrative notices.',
          '• Password hash: passwords are encrypted and hashed using robust, modern cryptographic functions (e.g., bcrypt/Argon2). We never store your plaintext password.'
        ]
      },
      {
        id: 'account-preferences',
        title: '3.2 IELTS Exam Preferences and Targets',
        badge: 'Optional',
        content: [
          'To tailor diagnostic tests, band score projections, and suggested practice prompts, you may provide optional study profile preferences:',
          '• Exam Module: IELTS Academic or IELTS General Training.',
          '• Target Band Score: Overall goal (e.g., Band 7.5) and target sub-scores (Speaking, Writing, Reading, Listening).',
          '• Scheduled Exam Date: Used to calculate recommended weekly practice cadences and countdown pacing.',
          '• Native Language & Study History: Used on an aggregate or optional basis to tailor common grammatical difficulty tips.'
        ]
      }
    ]
  },
  {
    id: 'information-users-provide',
    number: 4,
    title: '4. Information Users Provide',
    shortTitle: 'User Provided Info',
    summary: 'Direct correspondence, support inquiries, feedback submissions, and transaction records.',
    tags: ['support', 'feedback', 'surveys', 'billing', 'transactions'],
    subsections: [
      {
        id: 'user-support-comms',
        title: '4.1 Support Correspondence and Feedback',
        content: [
          'When you contact our customer support team via support@korvenzatech.com, submit bug tickets, participate in user surveys, or provide in-app feature feedback, we collect your message content, attachments, email address, and ticket history.',
          'This data is used solely to investigate your inquiry, provide technical assistance, and improve the reliability of IELTS AI Coach.'
        ]
      },
      {
        id: 'user-transactions',
        title: '4.2 Billing and Purchase Information',
        content: [
          'If you purchase a paid subscription or practice evaluation tier, transactions are handled through reputable third-party payment processors.',
          'KorvenzaTech does not store full credit card numbers, debit card PINs, or sensitive banking credentials on our servers. We receive only transaction confirmations, billing status, last 4 digits of the payment method, and billing zip codes necessary for accounting, invoicing, and tax compliance.'
        ]
      }
    ]
  },
  {
    id: 'ai-interaction-content',
    number: 5,
    title: '5. AI Interaction and User Content',
    shortTitle: 'AI Interaction & Content',
    summary: 'Specifics on how speaking audio, transcripts, essays, and practice answers are handled.',
    tags: ['speaking', 'audio', 'transcripts', 'writing', 'essays', 'prompts', 'ai evaluation'],
    subsections: [
      {
        id: 'ai-speaking-data',
        title: '5.1 Speaking Practice Audio and Transcripts',
        badge: 'User Controlled',
        content: [
          'When you complete IELTS Speaking practice tasks (Part 1, Part 2 cue cards, Part 3 discussion), our application captures your audio stream through your device\'s microphone with your explicit browser permission.',
          'Your audio is processed by speech-to-text engines to generate a textual transcript and acoustic analysis (including speaking rate, pause frequency, and pronunciation indicators).',
          'Audio recordings are stored securely in your private user locker and are never made publicly accessible. You have the ability to review, replay, or delete individual audio files and transcripts from your dashboard at any time.'
        ],
        callout: {
          type: 'security',
          title: 'Microphone Permission Transparency',
          text: 'IELTS AI Coach only accesses your microphone during active speaking practice sessions when you press "Record". We do not listen in the background, nor do we record any ambient audio outside of active test prompts.'
        }
      },
      {
        id: 'ai-writing-data',
        title: '5.2 Writing Task Submissions (Essays & Reports)',
        badge: 'User Controlled',
        content: [
          'When you submit responses for Academic Task 1 (graphs, charts, processes), General Training Task 1 (letters), or Task 2 (discursive essays), we store the prompt ID, your raw typed text, word count, timing data, and submitted revisions.',
          'This content is analyzed by AI evaluation engines against standard IELTS band descriptors to produce structured feedback, error corrections, and lexical enrichment suggestions.'
        ]
      }
    ]
  },
  {
    id: 'ielts-practice-learning-data',
    number: 6,
    title: '6. IELTS Practice and Learning Data',
    shortTitle: 'Practice & Learning Data',
    summary: 'Metrics, diagnostic scores, band estimations, error taxonomy, and progress tracking.',
    tags: ['scores', 'band score', 'analytics', 'fluency', 'pronunciation', 'lexical resource', 'grammar'],
    subsections: [
      {
        id: 'practice-metrics',
        title: '6.1 Diagnostic and Band Score History',
        content: [
          'To generate progress charts and diagnostic scorecards, we log performance indicators from your completed practice activities:',
          '• Band Score Estimates: Overall predicted band and criterion sub-scores (Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy, Fluency & Coherence, Pronunciation).',
          '• Grammatical and Vocabulary Patterns: Recurring syntax issues, repeated spelling errors, and transition word diversity.',
          '• Time and Cadence Metrics: Time spent per section, reading comprehension completion rate, and practice frequency over time.'
        ]
      },
      {
        id: 'practice-aggregation',
        title: '6.2 Aggregated and De-Identified Learning Analytics',
        content: [
          'We may aggregate and anonymize practice statistics across thousands of users (such as common difficult essay prompts or average score improvements) to refine our rubric models and benchmark difficulty curves.',
          'Anonymized and aggregated data contains no personal identifiers and cannot be traced back to individual accounts.'
        ]
      }
    ]
  },
  {
    id: 'usage-device-info',
    number: 7,
    title: '7. Usage and Device Information',
    shortTitle: 'Usage & Device Telemetry',
    summary: 'Technical diagnostic data, connection details, browser types, and system logs.',
    tags: ['telemetry', 'ip address', 'browser', 'os', 'logs', 'device', 'crash reports'],
    subsections: [
      {
        id: 'usage-telemetry',
        title: '7.1 Automated Technical Logs',
        badge: 'Automated',
        content: [
          'When you access the IELTS AI Coach platform, our servers automatically log standard network and device diagnostic information:',
          '• Device & Hardware Properties: Operating system, browser type and version, device model, screen resolution, and interface language.',
          '• Network Information: IP address (used for geolocation routing, fraud prevention, and session security) and Internet Service Provider type.',
          '• Interaction Events: Page navigation timestamps, feature engagement, error logs, and API latency metrics.',
          'This technical data is used strictly for platform stability, load balancing, preventing malicious attacks, and optimizing UI responsiveness across various screen sizes.'
        ]
      }
    ]
  },
  {
    id: 'how-we-use-information',
    number: 8,
    title: '8. How We Use Information',
    shortTitle: 'How We Use Information',
    summary: 'Specific purposes for processing your personal and IELTS exam preparation data.',
    tags: ['purposes', 'feedback', 'calibration', 'study plan', 'support', 'security'],
    subsections: [
      {
        id: 'use-purposes',
        title: '8.1 Core Operational Purposes',
        content: [
          'KorvenzaTech processes your data for the following lawful and legitimate educational purposes:',
          '1. Delivering Core Features: Providing instant AI feedback, scoring evaluations, and customized IELTS band reports on your essays and speaking recordings.',
          '2. Personalizing Learning: Recommending targeted study exercises based on identified weakness areas (e.g., complex sentence structures, modal verbs, or pronunciation clarity).',
          '3. Account Administration: Authenticating logins, managing subscription tiers, issuing transaction receipts, and providing security alerts.',
          '4. Technical Support: Resolving user-reported bugs, audio recording calibration issues, and answering student inquiries.',
          '5. Platform Security: Detecting unauthorized access, preventing automated abuse or scraping, and enforcing our terms of service.',
          '6. Product Quality Improvement: Refining our scoring accuracy, reducing AI latency, and optimizing test navigation workflows.'
        ],
        callout: {
          type: 'important',
          title: 'No Advertising Exploitation',
          text: 'We do not display third-party behavioral advertisements inside IELTS AI Coach, nor do we profile your personal practice history to sell targeted ads on other websites.'
        }
      }
    ]
  },
  {
    id: 'ai-processing',
    number: 9,
    title: '9. AI Processing and Model Transparency',
    shortTitle: 'AI Processing & Models',
    summary: 'How artificial intelligence models evaluate your language without compromising privacy.',
    tags: ['ai processing', 'llm', 'speech recognition', 'model training', 'rubric evaluation', 'inference'],
    subsections: [
      {
        id: 'ai-inference-flow',
        title: '9.1 AI Evaluation Mechanics',
        content: [
          'IELTS AI Coach utilizes state-of-the-art language models and automated speech recognition systems to assess your language proficiency against standard IELTS grading criteria.',
          'When you click "Evaluate Essay" or finish a speaking prompt, your submission is transmitted via encrypted API connections to our AI inference infrastructure.',
          'The AI model processes your text or transcript to analyze grammatical accuracy, lexical variety, coherence, paragraph structure, and task response, generating detailed sentence-by-sentence feedback and band score estimates.'
        ]
      },
      {
        id: 'ai-training-policy',
        title: '9.2 Model Training and Enterprise Agreements',
        content: [
          'We partner with tier-one AI service providers governed by zero-data-retention or enterprise data protection agreements.',
          'Under these enterprise agreements, your private practice submissions, essays, and voice transcripts submitted for real-time inference are not used by model providers to train foundation public AI models without your authorization.',
          'Our AI feedback serves as an educational aid. While calibrated closely to IELTS band criteria, official IELTS test scores can only be awarded by accredited IELTS examiners at official testing centers.'
        ]
      }
    ]
  },
  {
    id: 'third-party-services',
    number: 10,
    title: '10. Third-Party Services and Sub-Processors',
    shortTitle: 'Third-Party Services',
    summary: 'Categories of trusted cloud, inference, payment, and analytics sub-processors we rely on.',
    tags: ['subprocessors', 'cloud hosting', 'payments', 'email delivery', 'apis', 'vendors'],
    subsections: [
      {
        id: 'third-party-list',
        title: '10.1 Categories of Service Providers',
        content: [
          'To operate a high-availability, scalable global service, KorvenzaTech engages carefully vetted third-party vendors who process data on our behalf under strict data processing agreements:'
        ],
        table: {
          headers: ['Provider Category', 'Function in IELTS AI Coach', 'Data Accessed', 'Location'],
          rows: [
            ['Cloud Infrastructure & DB', 'Secure server hosting, database storage, and file hosting', 'Encrypted account and practice records', 'United States / Global CDN'],
            ['AI & Speech Inference APIs', 'Real-time text evaluation, speech-to-text transcription', 'Submitted essay text, audio streams for transcription', 'United States / Secure Cloud'],
            ['Payment Gateways', 'Subscription checkout, renewals, and invoice generation', 'Payment tokens, billing zip, transaction history', 'PCI-DSS Compliant Hosts'],
            ['Transactional Email', 'Account verification, password reset links, study alerts', 'Email address, user display name', 'Secure Cloud Regions'],
            ['Application Monitoring', 'System error tracking and API response performance', 'Anonymized crash logs and device metrics', 'Secure Diagnostic Clusters']
          ]
        }
      }
    ]
  },
  {
    id: 'cookies-similar-tech',
    number: 11,
    title: '11. Cookies and Similar Technologies',
    shortTitle: 'Cookies & Local Storage',
    summary: 'Use of session cookies, local storage tokens, and browser preferences.',
    tags: ['cookies', 'localstorage', 'session', 'theme', 'tokens', 'preferences'],
    subsections: [
      {
        id: 'cookies-purpose',
        title: '11.1 How We Use Cookies and Local Storage',
        content: [
          'IELTS AI Coach utilizes essential cookies and browser LocalStorage technologies to maintain active user sessions, secure authentication states, and remember interface preferences (e.g., Dark Mode setting, playback volume, preferred font scaling).',
          '• Strictly Necessary Tokens: Enable you to stay securely logged in as you navigate between practice modules and prevent cross-site request forgery.',
          '• Preference Storage: Retains user settings such as chosen target band, dark/light theme, and audio playback speeds.',
          '• Operational Performance: Temporarily caches active draft essays locally in your browser to prevent accidental text loss if your internet connection disconnects during a timed mock test.'
        ]
      },
      {
        id: 'cookies-control',
        title: '11.2 Your Cookie Choices',
        content: [
          'You can manage or disable cookies through your browser settings. However, disabling strictly necessary authentication tokens may prevent you from logging into your account or accessing personalized practice history.'
        ]
      }
    ]
  },
  {
    id: 'data-storage-security',
    number: 12,
    title: '12. Data Storage and Security Measures',
    shortTitle: 'Data Storage & Security',
    summary: 'Technical and organizational safeguards implemented to protect your learning data.',
    tags: ['security', 'encryption', 'tls', 'at rest', 'in transit', 'access control', 'vulnerability'],
    subsections: [
      {
        id: 'security-safeguards',
        title: '12.1 Technical and Organizational Safeguards',
        content: [
          'KorvenzaTech implements comprehensive technical, administrative, and physical security measures designed to protect your personal information from unauthorized access, loss, misuse, or alteration:',
          '• Encryption in Transit: All data transferred between your web browser and our servers is encrypted using modern Transport Layer Security (TLS 1.3 / HTTPS).',
          '• Encryption at Rest: Database entries, user profiles, and audio recordings stored on our cloud infrastructure are protected by AES-256 standard encryption.',
          '• Access Control & Least Privilege: Access to production environments is strictly restricted to authorized personnel who require access for system maintenance and are bound by confidentiality obligations.',
          '• Vulnerability Audits: We perform continuous automated dependency monitoring, code security scans, and periodic architectural reviews to patch vulnerabilities.'
        ],
        callout: {
          type: 'security',
          title: 'Security Responsibility',
          text: 'While we employ enterprise-grade safeguards, no method of electronic transmission or cloud storage is 100% immune to risk. We encourage you to use a unique, strong password for your IELTS AI Coach account and safeguard your login credentials.'
        }
      }
    ]
  },
  {
    id: 'data-retention',
    number: 13,
    title: '13. Data Retention and Lifecycle',
    shortTitle: 'Data Retention',
    summary: 'Clear timelines for retaining account info, practice essays, audio files, and logs.',
    tags: ['retention', 'lifecycle', 'audio storage', 'essay logs', 'purging', 'schedule'],
    subsections: [
      {
        id: 'retention-periods',
        title: '13.1 Retention Timelines by Data Type',
        content: [
          'We retain personal data only for as long as necessary to fulfill the educational purposes outlined in this policy or to satisfy legal, tax, and accounting requirements:',
          '• Account Profile Data: Retained for the duration of your active account lifecycle until you request account deletion.',
          '• Practice Essays & Transcripts: Retained in your active practice dashboard for your historical review until you delete specific submissions or delete your account.',
          '• Raw Audio Recordings: Retained in your private practice archive for up to 12 months from the date of creation, or immediately upon user deletion.',
          '• Technical Error & Access Logs: Automatically rotated and purged after 90 to 180 days.',
          '• Financial & Billing Records: Retained for up to 7 years in accordance with mandatory tax and commercial accounting regulations.'
        ]
      }
    ]
  },
  {
    id: 'user-rights-choices',
    number: 14,
    title: '14. User Rights and Choices',
    shortTitle: 'User Rights & Choices',
    summary: 'Your rights to access, export, rectify, restrict, or object to personal data processing.',
    tags: ['rights', 'access', 'rectification', 'export', 'portability', 'opt out', 'consent'],
    subsections: [
      {
        id: 'rights-breakdown',
        title: '14.1 Your Privacy Entitlements',
        content: [
          'Depending on your jurisdiction and applicable data protection laws, you possess fundamental rights regarding your personal information:',
          '• Right to Access: You can request a confirmation of whether we process your data and receive a readable copy of your personal and learning records.',
          '• Right to Rectification: You can update or correct inaccurate personal details, target band scores, or profile information directly inside your Account Settings.',
          '• Right to Data Portability: You may request an export of your practice logs, band score trajectory, and essay submissions in a structured, machine-readable format (JSON or CSV).',
          '• Right to Restrict Processing: You may request that we temporarily suspend processing of your data while an inquiry is investigated.',
          '• Right to Object: You have the right to object to processing based on legitimate interests at any time.'
        ]
      },
      {
        id: 'rights-exercise',
        title: '14.2 How to Exercise Your Rights',
        content: [
          'To submit a formal data request, simply send an email from your registered account address to support@korvenzatech.com with the subject line "Privacy Rights Request". We will verify your identity and respond within thirty (30) calendar days at no charge.'
        ]
      }
    ]
  },
  {
    id: 'account-data-deletion',
    number: 15,
    title: '15. Account and Data Deletion',
    shortTitle: 'Account & Data Deletion',
    summary: 'Clear step-by-step instructions for permanent account and data removal.',
    tags: ['deletion', 'delete account', 'erase', 'self service', 'scrubbing', 'permanent'],
    subsections: [
      {
        id: 'deletion-methods',
        title: '15.1 How to Delete Your Account and Data',
        badge: 'User Controlled',
        content: [
          'You have complete ownership over your account and may permanently delete your data at any time through either of two straightforward methods:',
          'Method 1 (Self-Service in App): Navigate to Account Settings > Privacy & Data Management > click "Permanently Delete Account". Confirm your password to initiate immediate erasure.',
          'Method 2 (Support Request): Email support@korvenzatech.com with the subject line "Delete My IELTS AI Coach Account". Our team will process the request within 48 to 72 business hours.'
        ],
        callout: {
          type: 'important',
          title: 'What Happens Upon Deletion?',
          text: 'Account deletion is irreversible. Your profile credentials, target band scores, speaking audio recordings, essay submissions, diagnostic charts, and personalized AI recommendations are permanently scrubbed from our active databases.'
        }
      },
      {
        id: 'deletion-backups',
        title: '15.2 Database Backups and Residual Data',
        content: [
          'Following active database deletion, residual cached data stored in encrypted disaster-recovery backup snapshots will be permanently overwritten in the normal rotation cycle (within a maximum of 30 days).',
          'We may retain minimal anonymized transaction identifiers where strictly necessary to satisfy statutory tax or legal audit obligations.'
        ]
      }
    ]
  },
  {
    id: 'childrens-privacy',
    number: 16,
    title: '16. Children\'s Privacy',
    shortTitle: 'Children\'s Privacy',
    summary: 'Age requirements and parental protections for IELTS exam prep students.',
    tags: ['children', 'age limit', 'coppa', 'minors', 'underage', 'parental consent'],
    subsections: [
      {
        id: 'children-rules',
        title: '16.1 Age Limitations and Protections',
        content: [
          'IELTS AI Coach is an educational test-preparation platform intended for individuals who are preparing for higher education or immigration language assessments.',
          'The Service is not directed to children under the age of 13 (or under 16 where applicable by local law). We do not knowingly collect or solicit personal information from individuals below these minimum age thresholds.',
          'If we discover that a child under the qualifying age has created an account and submitted personal data without verified parental or legal guardian consent, we will promptly delete that account and all associated practice submissions.'
        ],
        callout: {
          type: 'info',
          title: 'Parent or Guardian Notice',
          text: 'If you believe your child has registered an account without your consent, please contact us immediately at support@korvenzatech.com so we can investigate and remove the records.'
        }
      }
    ]
  },
  {
    id: 'international-data-processing',
    number: 17,
    title: '17. International Data Processing',
    shortTitle: 'International Processing',
    summary: 'Cross-border data transfers and protection safeguards for global learners.',
    tags: ['international', 'cross border', 'transfers', 'global', 'cloud regions', 'safeguards'],
    subsections: [
      {
        id: 'international-transfers',
        title: '17.1 Cross-Border Transfers and Safeguards',
        content: [
          'KorvenzaTech serves IELTS candidates across the globe. To deliver fast AI scoring and reliable cloud hosting, your information may be transferred to, stored, and processed on servers located in the United States and other international cloud availability zones.',
          'When we transfer personal data across international boundaries, we ensure that appropriate safeguards are in place, including Standard Contractual Clauses (SCCs), data processing agreements with enterprise vendors, and robust encryption standards to protect your information irrespective of geographic location.'
        ]
      }
    ]
  },
  {
    id: 'changes-to-policy',
    number: 18,
    title: '18. Changes to This Privacy Policy',
    shortTitle: 'Policy Updates',
    summary: 'How updates are communicated, revision history, and notification protocols.',
    tags: ['updates', 'revisions', 'amendments', 'notification', 'material changes'],
    subsections: [
      {
        id: 'changes-notice',
        title: '18.1 Modification Notification Protocol',
        content: [
          'We may periodically update this Privacy Policy to reflect enhancements to our AI evaluation tools, regulatory requirements, or changes in operational practices.',
          'When updates are made, we will revise the "Last Updated" date at the top of this document.',
          'For significant or material changes that impact how your personal data is handled, we will provide prominent advance notice—such as an in-app banner notice or direct email communication to your registered email address—prior to the changes taking effect.',
          'Your continued use of IELTS AI Coach following the posting of an updated Privacy Policy signifies your understanding and acceptance of the revised terms.'
        ]
      }
    ]
  },
  {
    id: 'contact-us',
    number: 19,
    title: '19. Contact Us',
    shortTitle: 'Contact KorvenzaTech',
    summary: 'Direct contact details for privacy inquiries, data deletion, and support.',
    tags: ['contact', 'email', 'support', 'korvenzatech', 'inquiries', 'help'],
    subsections: [
      {
        id: 'contact-details',
        title: '19.1 Official Contact Information',
        content: [
          'If you have any questions, concerns, or requests regarding this Privacy Policy or our data management practices, please contact KorvenzaTech through our official communication channels:'
        ],
        callout: {
          type: 'tip',
          title: 'Direct Privacy Contacts',
          text: '• Primary Support Email: support@korvenzatech.com\n• Official Website: https://korvenzatech.com\n• Application: IELTS AI Coach by KorvenzaTech\n• Response Commitment: We aim to acknowledge and respond to all privacy-related requests within 1 to 2 business days.'
        }
      }
    ]
  }
];

export const QUICK_SUMMARY_ITEMS = [
  {
    title: 'Zero Data Selling',
    description: 'We never sell your essays, speech recordings, or personal information to advertisers or data brokers.',
    tag: 'Strict Policy'
  },
  {
    title: 'AI Transparency',
    description: 'AI models analyze your inputs solely to give IELTS band score feedback, grammar corrections, and fluency tips.',
    tag: 'Educational Aid'
  },
  {
    title: 'Complete Deletion Control',
    description: 'You can delete individual recordings or completely wipe your entire account directly from your settings anytime.',
    tag: 'Self-Service'
  },
  {
    title: 'Robust Security',
    description: 'All network transmissions use TLS 1.3 encryption and stored data is encrypted at rest using AES-256.',
    tag: 'Encrypted'
  }
];
