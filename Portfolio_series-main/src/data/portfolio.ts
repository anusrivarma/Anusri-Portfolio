
/** Central editable portfolio content for Sai Anusri Varma. */
export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sai Anusri Varma',
  displayName: 'Sai Anusri Varma',
  firstName: 'ANUSRI',
  seriesTag: 'THE SERIES',
  originalLabel: 'ANU ORIGINAL',
  role: 'AI/ML Student | Aspiring Data Analyst | Tech Enthusiast',
  tagline: ['Turning Data Into Intelligence.'],
  intro: "I'm passionate about Artificial Intelligence, Machine Learning, and Data Analytics. I enjoy working with data, building intelligent applications, and creating technology-driven solutions to real-world problems. I'm continuously learning, experimenting, and exploring new technologies to turn ideas into meaningful solutions.",
  location: 'Andhra Pradesh, India',
  email: 'anuvarma6789@gmail.com',
  phone: '9346934446',
  links: {
    linkedin: 'https://www.linkedin.com/in/sai-anusri-varma-bhupathiraju-386565375',
    github: 'https://github.com/anusrivarma'
  },
  resumePdf: '',
  portrait: {
    src: '/assets/anu.webp',
    srcSet: '/assets/anu.webp',
    alt: 'Sai Anusri Varma profile photo'
  },
  interests: [
    'Exploring New Technologies',
    'Data Analysis & Visualization',
    'Artificial Intelligence & Machine Learning',
    'Building Creative Projects',
    'Learning New Skills',
    'Problem Solving'
  ],
};

export const education = [
  {
    school: 'Aditya University',
    place: 'Andhra Pradesh, India',
    degree: 'B.Tech — Artificial Intelligence & Machine Learning',
    period: 'Currently pursuing',
    score: 'B.Tech • AI & ML'
  }
];

export const experience = [
  {
    company: 'Projects & Practical Experience',
    role: 'Fresher',
    place: 'India',
    period: 'Ongoing',
    points: [
      'Fresher seeking opportunities to apply technical knowledge and continue learning.',
      'Built practical projects in email classification, sales analytics, and healthcare analytics.'
    ]
  }
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  demo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

const red: Palette = {
  from: '#2a0610',
  via: '#7a0f24',
  to: '#0b0710',
  accent: '#ff3d5a'
};

const amber: Palette = {
  from: '#1a0d02',
  via: '#8a4a07',
  to: '#0a0806',
  accent: '#ffb547'
};

const ocean: Palette = {
  from: '#04121f',
  via: '#0f4c6e',
  to: '#05080d',
  accent: '#4cc9ff'
};

export const projects: Project[] = [
  {
    id: 'mailguard',
    title: 'MailGuard – Spam Email Classifier',
    year: '2026',
    genre: 'Machine Learning • Email Security',
    logline: 'A machine-learning application that classifies email messages as spam or legitimate.',
    stack: ['Python', 'Machine Learning', 'Streamlit'],
    build: [
      'Developed an interactive email classification application using Python and machine-learning techniques.',
      'Built a Streamlit interface to make email classification easy to test and understand.'
    ],
    features: [
      'Spam and legitimate email classification',
      'Interactive Streamlit interface',
      'Model evaluation metrics'
    ],
    metrics: [
      { value: '87.50%', label: 'accuracy' },
      { value: '91.67%', label: 'recall' },
      { value: '88.00%', label: 'F1 score' }
    ],
    github: 'https://github.com/anusrivarma/MailGuard-Spam-Email-Classifier',
    palette: red,
    motif: 'shield'
  },
  {
    id: 'sales-intelligence',
    title: 'Sales Intelligence Platform',
    year: '2026',
    genre: 'Data Analytics • Business Intelligence',
    logline: 'An interactive platform for exploring sales performance, customer segments, forecasts, and anomalies.',
    stack: ['Python', 'Pandas', 'Plotly', 'Streamlit'],
    build: [
      'Created a sales analytics platform using a large retail transaction dataset.',
      'Implemented executive dashboards, customer segmentation, forecasting, anomaly detection, and reporting features.'
    ],
    features: [
      'Executive sales dashboard',
      'RFM customer segmentation',
      'Sales forecasting',
      'Anomaly detection',
      'What-if analysis and reports'
    ],
    metrics: [
      { value: '1.06M+', label: 'rows loaded' },
      { value: '40K+', label: 'orders analyzed' },
      { value: '5,878', label: 'customers' }
    ],
    github: 'https://github.com/anusrivarma/Sales-Intelligence-Platform',
    demo: 'https://sales-intelligence-platform-edqzj8h8zi5gfqdpfok5md.streamlit.app',
    palette: amber,
    motif: 'flow'
  },
  {
    id: 'healthcare-intelligence',
    title: 'Healthcare Intelligence Platform',
    year: '2026',
    genre: 'Healthcare Analytics • Machine Learning',
    logline: 'A healthcare analytics dashboard demonstrating operational insights using a synthetic healthcare dataset.',
    stack: ['Python', 'Pandas', 'Machine Learning', 'Streamlit'],
    build: [
      'Built an interactive healthcare intelligence dashboard using Streamlit.',
      'Included analytics and machine-learning modules for length-of-stay insights, admission forecasting, anomaly detection, and segmentation.'
    ],
    features: [
      'Healthcare KPI dashboard',
      'Length-of-stay model',
      'Admission forecasting',
      'Anomaly detection',
      'Patient segmentation'
    ],
    metrics: [
      { value: '12', label: 'dashboard features' },
      { value: '4', label: 'analytics modules' }
    ],
    github: 'https://github.com/anusrivarma/Healthcare-Intelligence-Platform',
    demo: 'https://healthcare-intelligence-platform-anu.streamlit.app',
    palette: ocean,
    motif: 'tenants'
  }
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'hacksprint-2',
    title: 'HACKSPRINT 2.0',
    org: 'Aditya Institute of Technology and Management (AITAM), Tekkali',
    detail: 'Participated in a National Level Hackathon held on 28–29 August 2026.',
    laurel: 'Participation'
  },
  {
    id: 'iot-ai-esp32',
    title: 'Build Smart Solutions: IoT & AI with ESP32',
    org: 'Department of Artificial Intelligence and Machine Learning, Aditya University',
    detail: 'Successfully completed a five-day hands-on workshop from 3–7 August 2026.',
    laurel: 'Certificate of Excellence'
  },
  {
    id: 'building-smart-portfolio',
    title: 'Building Smart Portfolio',
    org: 'Chanakya Capital Club, Aditya University',
    detail: 'Participated in the event held on 6 and 17 April 2026.',
    laurel: 'Participation'
  }
];

export type Certification = {
  issuer: string;
  name: string;
  link: string;
};

export const certifications: Certification[] = [];

export type Skill = {
  name: string;
  mono: string;
  note?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'analytics',
    title: 'Data & Analytics',
    subtitle: 'Working with data and insights',
    skills: [
      { name: 'Excel', mono: 'Ex' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'Power BI', mono: 'BI' },
      { name: 'Data Analysis', mono: 'DA' }
    ]
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core tools',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' }
    ]
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent applications',
    skills: [
      { name: 'Machine Learning', mono: 'ML' },
      { name: 'Streamlit', mono: 'St' }
    ]
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Communication',
    skills: [
      { name: 'English', mono: 'En' },
      { name: 'Telugu', mono: 'Te' },
      { name: 'Hindi', mono: 'Hi' }
    ]
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'What I enjoy exploring',
    skills: [
      { name: 'New Technologies', mono: 'Nt' },
      { name: 'Data Visualization', mono: 'Dv' },
      { name: 'Creative Projects', mono: 'Cp' },
      { name: 'Problem Solving', mono: 'Ps' }
    ]
  }
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['MailGuard', 'Sales Intelligence Platform', 'Healthcare Intelligence Platform'],
  Excel: ['Data analysis'],
  SQL: ['Data analysis'],
  'Power BI': ['Data visualization'],
  'Machine Learning': ['MailGuard', 'Healthcare Intelligence Platform'],
  'Data Analysis': ['Sales Intelligence Platform', 'Healthcare Intelligence Platform'],
  Streamlit: ['All three projects'],
  Pandas: ['Sales Intelligence Platform', 'Healthcare Intelligence Platform'],
  NumPy: ['Python data analysis']
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Learning Journey',
    period: 'Present',
    synopsis: 'Building a foundation in Artificial Intelligence, Machine Learning, and Data Analytics.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'AI & ML Student',
        description: 'B.Tech in Artificial Intelligence and Machine Learning at Aditya University.',
        tags: ['B.Tech', 'AI & ML'],
        runtime: 'Currently pursuing',
        palette: ocean
      }
    ]
  },
  {
    number: 2,
    title: 'Learning by Building',
    period: '2026',
    synopsis: 'Practical projects that turn technical learning into working applications.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'MailGuard',
        description: 'Machine-learning based spam email classification application.',
        tags: ['Python', 'Machine Learning', 'Streamlit'],
        runtime: 'Project',
        palette: red
      },
      {
        code: 'S02 E02',
        title: 'Sales Intelligence',
        description: 'Business and sales analytics platform with dashboards and forecasting.',
        tags: ['Python', 'Pandas', 'Plotly'],
        runtime: 'Project',
        palette: amber
      },
      {
        code: 'S02 E03',
        title: 'Healthcare Intelligence',
        description: 'Healthcare analytics dashboard with machine-learning modules.',
        tags: ['Python', 'Pandas', 'Machine Learning'],
        runtime: 'Project',
        palette: ocean
      }
    ]
  }
];

export type TopPick = {
  label: string;
  title: string;
  detail: string;
  palette: Palette;
};

export const topPicks: TopPick[] = [
  {
    label: 'Featured project',
    title: 'Sales Intelligence',
    detail: 'Business & Sales Analytics',
    palette: amber
  },
  {
    label: 'Machine Learning',
    title: 'MailGuard',
    detail: 'Spam Email Classifier',
    palette: red
  },
  {
    label: 'Analytics',
    title: 'Healthcare Intelligence',
    detail: 'Healthcare Analytics',
    palette: ocean
  },
  {
    label: 'Core skill',
    title: 'Python',
    detail: 'Data and application development',
    palette: ocean
  },
  {
    label: 'Visualization',
    title: 'Power BI',
    detail: 'Data visualization',
    palette: amber
  },
  {
    label: 'Data handling',
    title: 'Pandas',
    detail: 'Data analysis workflows',
    palette: red
  }
];

export type IntroSlide = {
  kicker: string;
  title: string;
  lines: string[];
  chips?: string[];
};

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introduction',
    title: 'Sai Anusri Varma',
    lines: ['AI/ML Student', 'Aspiring Data Analyst • Tech Enthusiast']
  },
  {
    kicker: 'Education',
    title: 'B.Tech · AI & ML',
    lines: ['Aditya University', 'Currently pursuing']
  },
  {
    kicker: 'Skills',
    title: 'Turning Data Into Intelligence.',
    lines: [
      'Python · Excel · SQL · Power BI',
      'Machine Learning · Pandas · NumPy · Streamlit'
    ],
    chips: ['Python', 'Excel', 'SQL', 'Power BI']
  },
  {
    kicker: 'Projects',
    title: 'Three Projects',
    lines: [
      'MailGuard — Spam Email Classifier',
      'Sales Intelligence Platform — Business & Sales Analytics',
      'Healthcare Intelligence Platform — Healthcare Analytics'
    ]
  },
  {
    kicker: 'Interests',
    title: 'Always Learning',
    lines: [
      'Exploring new technologies',
      'Data analysis and visualization',
      'AI, ML and creative project building'
    ]
  }
];

export type ProfileId = 'anu' | 'recruiter' | 'developer' | 'creative';

export type SectionId =
  | 'about'
  | 'journey'
  | 'originals'
  | 'picks'
  | 'skills'
  | 'moments'
  | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'anu',
    name: 'ANU',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story']
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Projects & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks']
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects and technology first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story']
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story and highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story']
  }
];

export const sectionMeta: Record<
  SectionId,
  { nav: string; card: string; meta: string; palette: Palette }
> = {
  about: {
    nav: 'About',
    card: 'About Me',
    meta: 'The Pilot • Education & experience',
    palette: ocean
  },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons`,
    palette: amber
  },
  originals: {
    nav: 'Originals',
    card: 'My Projects',
    meta: `${projects.length} Originals`,
    palette: red
  },
  picks: {
    nav: 'Top Picks',
    card: 'Top Picks',
    meta: 'Featured skills & projects',
    palette: ocean
  },
  skills: {
    nav: 'Skills',
    card: 'My Skills',
    meta: `${skillCategories.length} Categories`,
    palette: ocean
  },
  moments: {
    nav: 'Moments',
    card: 'My Achievements',
    meta: 'Achievements & certifications',
    palette: red
  },
  story: {
    nav: 'Resume',
    card: 'The Full Story',
    meta: 'Resume • Add your PDF',
    palette: red
  }
};
