import financeShot from './assets/finance-tracker.png'
import esscoPhoto from './assets/essco.jpg'
import olPhoto from './assets/orientation.jpg'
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
    period: 'May 2026 to now',
    role: 'First Year Ambassador Lead',
    logo: fyaPhoto,
    photo: true,
    org: 'TMU First-Year Engineering Office (FYEO)',
    at: 'first-year engineering office (fyeo)',
    notes: ['Lead the First-Year Ambassador team', 'Run pre-orientation programs like EngTech and EngSports', 'Host the Staff Spotlight interview series', 'Help plan the FYEO co-op conference'],
  },
  {
    period: 'May 2026 to now',
    role: 'Vice President of Corporate Relations',
    logo: vpCorpsPhoto,
    photo: true,
    org: 'Metropolitan Undergraduate Engineering Society (MUES)',
    at: 'metropolitan undergraduate engineering society (mues)',
    notes: ['Lead sponsorship outreach and build industry partnerships', 'Run Corps Congress, a monthly sponsorship meeting for student groups', 'Create sponsorship resources and templates for student groups'],
  },
  {
    period: 'May 2026 to now',
    role: 'Outreach Commissioner',
    logo: esscoPhoto,
    photo: true,
    org: "Engineering Student Societies' Council of Ontario (ESSCO)",
    at: 'engineering student societies\' council of ontario (essco)',
    notes: ['Create platforms for engineering students'],
  },
  {
    period: 'Jul 2026 to Sep 2026',
    role: 'Frosh Captain',
    logo: olPhoto,
    photo: true,
    org: 'Metropolitan Undergraduate Engineering Society (MUES)',
    at: 'metropolitan undergraduate engineering society (mues)',
    notes: ['Captain of House Pinocchio for Frosh 2026', 'Led a team of 18 leaders', 'Helped organize House Games', 'Logs Director for the same week'],
  },

]

export const skills = [
  { label: 'Languages', items: 'Python, C, C++, Java, JavaScript, TypeScript, HTML, CSS, SQL' },
  { label: 'Frameworks', items: 'React, Node.js, Flask, Vite, Java Swing, ROS2, LangChain' },
  { label: 'Tools', items: 'Git, GitHub, Linux, Vercel, Render, SQLite, VS Code' },
]

export const posts = [
  { date: 'Nov 2026', title: 'Finishing the Niagara Falls Marathon on a bad foot', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7525646861542752256/' },
  { date: 'Oct 2026', title: 'Speaking on the ESSCO 101 panel', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516236155550433281/' },
  { date: 'Oct 2026', title: 'Lessons from the Young Professionals Leadership Summit', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7513263958544347136/' },
  { date: 'Sep 2026', title: 'MCing Academic Orientation as FYA Lead', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7507875953516408833/' },
  { date: 'Nov 2025', title: 'Second place at the Metropolitan Engineering Competition', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7400684072143831040/' },
  { date: 'Sep 2025', title: 'My summer as a First-Year Ambassador', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7368817031586013186/' },
  { date: 'May 2025', title: 'IEEE Computer Society wins Student Group of the Year', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7329284815025803264/' },
  { date: 'Nov 2024', title: 'Building a hydraulic lift bridge at MEC 2024', href: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7264865787914375168/' },
  { date: 'Sep 2024', title: 'A workshop on retrieval-augmented generation', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7243723355185442816/' },
  { date: 'Sep 2024', title: 'Headstarter Toronto with software engineers', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7238711111435378688/' },
]

export const links = {
  email: 'mailto:riteshpr8@gmail.com',
  github: 'https://github.com/RiteshNallapareddy',
  linkedin: 'https://linkedin.com/in/ritesh-nallapareddy',
}

export const highlights = [
  "mc'd and delivered the keynote at academic orientation",
  'built pathfinder, a course and team recommender, with the first-year engineering office',
  'took second place in engineering communication at mec two years running',
  'ran the niagara falls marathon',
  'lead sponsorship and industry partnerships for mues',
]
