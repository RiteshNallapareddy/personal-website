import financeShot from './assets/finance-tracker.png'
import tmuLogo from './assets/logo-tmu.png'
import muesLogo from './assets/logo-mues.png'
import vpCorpsPhoto from './assets/vp-corps.jpg'
import fyaPhoto from './assets/fya-lead.jpg'

export const projects = [
  {
    title: 'TMU Course & Student Group Recommender',
    description:
      'A recommendation web app built with the First Year Engineering Office that matches incoming engineering students to liberal studies electives and design teams by interest, using a shared TypeScript matching engine.',
    tech: 'Next.js, React, TypeScript, Playwright',
    year: '2026',
    links: [{ label: 'GitHub', href: 'https://github.com/RiteshNallapareddy/tmu-course-group-recommender' }],
  },
  {
    title: 'Finance Tracker',
    description:
      'A full-stack finance dashboard with 10 REST API endpoints that tracks income and expenses by category alongside a live stock portfolio with real-time profit and loss, plus financial news.',
    tech: 'Python, Flask, SQLite, JavaScript, yfinance',
    year: '2026',
    image: financeShot,
    links: [
      { label: 'Live', href: 'https://finance-tracker-lac-omega.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/RiteshNallapareddy/finance-tracker' },
    ],
  },
]

export const experience = [
  {
    period: 'Sept 2026 to now',
    role: 'Project Manager, CEN100 Introduction to Engineering',
    logo: tmuLogo,
    org: 'TMU Faculty of Engineering and Architectural Science',
    description: 'Lead weekly tutorials for 30 first-year students across 3 sections, guiding team engineering design projects.',
  },
  {
    period: 'May 2026 to now',
    role: 'First Year Ambassador Lead',
    logo: fyaPhoto,
    photo: true,
    org: 'TMU First-Year Engineering Office (FYEO)',
    description: 'Lead 38 upper-year ambassadors, run pre-orientation programs and delivered the Academic Orientation keynote to 1,000+ students.',
  },
  {
    period: 'May 2026 to now',
    role: 'Outreach Commissioner',
    mark: 'ESSCO',
    org: "Engineering Student Societies' Council of Ontario (ESSCO)",
    description: 'Create platforms for engineering students.',
  },
  {
    period: 'May 2026 to now',
    role: 'Vice President of Corporate Relations',
    logo: vpCorpsPhoto,
    photo: true,
    org: 'Metropolitan Undergraduate Engineering Society (MUES)',
    description: 'Lead corporate sponsorship strategy and outreach to 17+ companies, and built a 217-company sponsor prospect database.',
  },
  {
    period: 'May 2025 to now',
    role: 'Orientation Leader',
    logo: muesLogo,
    org: 'Metropolitan Undergraduate Engineering Society (MUES)',
  },
  {
    period: 'Nov 2025 to now',
    role: 'Peer Mentor',
    mark: 'TMP',
    org: 'Tri-Mentoring Program',
    description: 'Mentor 8 to 12 first-year engineering students through the academic and social transition to university.',
  },
  {
    period: 'Nov 2024 to Apr 2026',
    role: 'Director of Technology, then Vice President of Technology',
    mark: 'GDG',
    org: 'Google Developer Groups on Campus TMU',
    description: 'Ran coding and web development workshops for 150+ participants.',
  },
  {
    period: 'May 2025 to Apr 2026',
    role: 'Vice President of Professional Development',
    mark: 'ECES',
    org: 'ECESTORMS',
    description: 'Planned 5+ professional development events per semester, partnering with faculty, industry and alumni.',
  },
  {
    period: 'May 2025 to Apr 2026',
    role: 'First Year Ambassador',
    logo: tmuLogo,
    org: 'TMU Faculty of Engineering and Architectural Science',
    description: 'Represented the faculty in outreach and helped plan events for first-year audiences of 80 to 120 students.',
  },
  {
    period: 'Oct 2024 to Apr 2025',
    role: 'First Year Representative, External Affairs',
    mark: 'IEEE',
    org: 'IEEE Computer Society Toronto Metropolitan Chapter',
  },
]

export const skills = [
  { label: 'Languages', items: 'Python, C, C++, Java, JavaScript, TypeScript, HTML, CSS, SQL' },
  { label: 'Frameworks', items: 'React, Node.js, Flask, Vite, Java Swing, ROS2, LangChain' },
  { label: 'Tools', items: 'Git, GitHub, Linux, Vercel, Render, SQLite, VS Code' },
]

export const posts = [
  {
    date: 'Soon',
    title: 'How a card tap works, from terminal to settlement',
    summary: 'Authorization, clearing and settlement in plain language. One short post a week, starting here.',
    href: null,
  },
]

export const links = {
  email: 'mailto:riteshpr8@gmail.com',
  github: 'https://github.com/RiteshNallapareddy',
  linkedin: 'https://linkedin.com/in/ritesh-nallapareddy',
}

export const highlights = [
  'delivered the Academic Orientation keynote to 1,000+ first-year students',
  'built a 217-company sponsor prospect database and led outreach to 17+ companies at MUES',
  'lead 38 upper-year ambassadors as First Year Ambassador Lead',
  'built a full-stack finance tracker with 10 REST API endpoints and live stock P&L',
]
