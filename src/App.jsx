import { useEffect, useState } from 'react'
import './App.css'
import tmuLogo from './assets/logo-tmu.png'
import fyeoLogo from './assets/logo-fyeo.png'
import muesLogo from './assets/logo-mues.png'
import floorImg from './assets/floor-ink.png'
import { projects, experience, skills, posts, links, highlights } from './data.js'

const Icon = ({ name }) => {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'email') return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
  if (name === 'linkedin') return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2-2s2 .7 2 2v3" /></svg>
  if (name === 'link') return <svg {...p}><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700" /></svg>
  if (name === 'github') return <svg {...p}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" /></svg>
  return null
}

const Org = ({ logo, href, invert, children }) => (
  <a className="org-link" href={href} target="_blank" rel="noreferrer">
    <img className={invert ? 'org-logo dark-invert' : 'org-logo'} src={logo} alt="" />{children}
  </a>
)

// People on the floor, as [x, y, width, height, dx, dy, seconds] in floor-ink.png pixels
const people = [
  [174, 246, 15, 26, 0, 2, 0.9],
  [213, 252, 15, 26, 2, 0, 1.6],
  [249, 256, 15, 32, 0, 2, 1.2],
  [307, 260, 14, 30, -2, 0, 1.8],
  [322, 262, 14, 30, 0, 2, 1.0],
  [373, 250, 16, 28, 2, 0, 1.4],
  [398, 262, 18, 26, 0, 2, 1.1],
  [150, 270, 18, 28, 0, 1, 0.8],
  [196, 196, 16, 18, 0, 1, 0.7],
  [233, 196, 16, 18, 0, 1, 1.3],
  [340, 198, 16, 22, 0, 2, 0.9],
  [368, 196, 14, 22, 0, 1, 1.5],
  [231, 222, 14, 24, 2, 0, 2.0],
  [302, 224, 14, 24, 0, 2, 1.3],
  [182, 176, 14, 18, 0, 1, 1.0],
  [264, 130, 14, 22, 0, 1, 0.8],
  [284, 132, 14, 20, 1, 0, 1.7],
  [352, 224, 16, 20, 0, 1, 0.75],
  [390, 186, 14, 20, 0, 1, 1.15],
  [160, 220, 14, 22, 1, 0, 1.9],
  [128, 248, 16, 28, 0, 2, 1.05],
  [110, 262, 16, 28, 2, 0, 1.55],
  [58, 270, 18, 28, 0, 2, 0.95],
  [434, 268, 16, 30, 0, 2, 1.25],
  [462, 246, 16, 26, 2, 0, 1.7],
  [508, 286, 18, 26, 0, 2, 0.85],
]

// Ticker board cells that blink, as [x, y, width, height] in floor-ink.png pixels
const flickers = [[224, 14, 16, 7], [320, 24, 29, 7], [158, 26, 52, 8], [224, 36, 16, 7], [320, 14, 29, 7]]

const FloorPanel = () => (
  <aside className="floor" aria-hidden="true">
    <div className="floor-scene" style={{ '--scene': `url(${floorImg})` }}>
      <div className="floor-stage">
        <img src={floorImg} alt="" />
        <span className="floor-tape"><span /><span /></span>
        {people.map(([x, y, w, h, dx, dy, t]) => (
          <span className="floor-person" key={`${x}-${y}`} style={{ '--x': x, '--y': y, '--w': w, '--h': h, '--dx': dx, '--dy': dy, '--t': `${t}s` }} />
        ))}
        {flickers.map(([x, y, w, h]) => (
          <span className="floor-flicker" key={`${x}-${y}`} style={{ '--x': x, '--y': y, '--w': w, '--h': h }} />
        ))}
      </div>
    </div>
  </aside>
)

const menu = [
  { id: 'work', title: 'Projects', note: `${projects.length} projects` },
  { id: 'experience', title: 'Involvement', note: `${experience.length} roles` },
  { id: 'archive', title: 'Archive', note: '1 entry' },
]

function Work() {
  return (
    <div className="grid">
      {projects.map((p) => {
        const main = p.links[0]
        return (
          <a className="card" key={p.title} href={main.href} target="_blank" rel="noreferrer">
            <div className="card-img">
              {p.image ? <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" /> : <span className="card-ph mono">{p.tech}</span>}
            </div>
            <div className="card-bar">
              <span className="card-title">{p.title} ↗</span>
              <span className="card-year mono">{p.year}</span>
            </div>
            <p className="card-desc">{p.description}</p>
          </a>
        )
      })}
    </div>
  )
}

const orgLogos = { mues: muesLogo, 'first-year engineering office': fyeoLogo }

function Experience() {
  return (
    <div className="archive roles">
      {experience.map((e) => (
        <article className="archive-row role" key={e.role + e.period}>
          <img className="role-shot" src={e.logo} alt="" />
          <div className="role-text">
            <h2>{e.role}</h2>
            <div className="role-org">
              at{' '}
              <a className="org-link" href={e.href} target="_blank" rel="noreferrer">
                {orgLogos[e.at] && <img className="org-logo" src={orgLogos[e.at]} alt="" />}{e.at}
              </a>
            </div>
            <ul>{e.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  )
}

function Skills() {
  return (
    <div className="rows">
      {skills.map((s) => (
        <div className="row" key={s.label}>
          <div className="row-index mono">{s.label}</div>
          <div className="row-main"><p className="row-desc plain">{s.items}</p></div>
        </div>
      ))}
    </div>
  )
}

function Writing() {
  return (
    <div className="posts">
      {posts.map((p) => (
        <a className="post" key={p.href} href={p.href} target="_blank" rel="noreferrer">
          <span className="post-date mono">{p.date}</span>
          <span className="post-title">{p.title}</span>
          <span className="post-arrow">↗</span>
        </a>
      ))}
    </div>
  )
}

// Draft entry for review before it goes live.
const archive = [
  {
    slug: 'pathfinder-2026',
    title: 'pathfinder',
    when: "nov '26",
    text: 'building a course and team recommender with the first-year engineering office.',
    body: [
      { p: 'building a course and team recommender with the first-year engineering office.' },
      { img: '/archive/pathfinder-home.jpg', alt: 'The Pathfinder home page asking what you are looking for, with options for liberal studies electives or design teams and student groups', caption: 'The home page' },
      { h: 'Where it came from' },
      { p: 'As FYA Lead I work with first-year students, and two questions matter to all of them: which liberal studies elective to take and where to get involved. The answers exist, but they are spread across long calendar lists and web pages.' },
      { p: 'So I built Pathfinder with the First-Year Engineering Office. You pick a few things you are interested in and it returns the courses, design teams and student groups that fit.' },
      { h: 'The rules I set' },
      { p: 'Before writing code in August I wrote down how it should behave. Recommendations come from real course content and not just titles, every match is explained and missing information gets flagged instead of guessed.' },
      { img: '/archive/pathfinder-interests.jpg', alt: 'The interest picker with topics such as World History and History of Science and Tech', caption: 'Pick up to three interests' },
      { h: 'What it does' },
      { p: 'The elective side covers 121 Table A courses from the 2026 to 2027 calendar. It shows your top matches, why they matched and notes such as when a course is usually meant for upper years.' },
      { img: '/archive/pathfinder-matches.jpg', alt: 'A results page showing History of Science and Technology as the top match', caption: 'Every match says why it is there' },
      { p: 'The second side covers 53 design teams, student groups and student government bodies across the faculty. You can add your program to bring groups in your discipline forward.' },
      { img: '/archive/pathfinder-groups.jpg', alt: 'The optional program selection step listing engineering programs', caption: 'The teams and groups path' },
      { p: 'It is built with Next.js, React and TypeScript and runs on Vercel.' },
      { h: 'Launch' },
      { p: 'It launched on November 29, ahead of winter enrolment, with a post on the First-Year Engineering Office Instagram. The office now has the code in its own GitHub account so it can keep running after me.' },
      { h: 'The takeaway' },
      { p: 'The hard part was not the matching. It was getting the information right and being honest where it was missing, because a recommendation only helps if a student can trust it.' },
      { p: 'Thank you to the First-Year Engineering Office for backing the idea and helping get it in front of students.' },
    ],
  },
  {
    slug: 'mec-2026',
    title: 'running it back',
    when: "nov '26",
    text: 'how an all nighter turned into a physical model and a second straight silver at MEC.',
    body: [
      { p: 'how an all nighter turned into a physical model and a second straight silver at MEC.' },
      { img: '/archive/mec-2026.jpg?v=2', alt: 'Four people on stage, two of them holding second place plaques', caption: 'Second place in Communications, MEC 2026' },
      { h: 'The beginning' },
      { p: 'My first MEC was in 2024, in junior design. My team, Young Problem Solvers, built a hydraulic lift bridge, a website to document it and a CAD model.' },
      { p: 'A year later Rhakesh Uthayakumar and I tried something different. We formed VIP Communications, entered Engineering Communication with a system to filter microplastics out of water and pulled an all nighter putting it together in one go. We finished second.' },
      { p: 'This year we came back to the same category with the same team name. Second place was a great result, and it also left one spot to chase.' },
      { h: 'The challenge' },
      { p: 'The theme was Feeding the Future, designing smart infrastructure for urban food security. Every team got the same approved project, the Toronto Community Food Access and Smart Distribution Network, and had to explain it to a non technical public audience.' },
      { p: 'We were not allowed to redesign it. The budget, the timeline and the specs were fixed, so the only thing that could set a team apart was how clearly they told the story. That meant being honest about the limits too, like the fact that backup power keeps the monitoring running during an outage but not the cooling.' },
      { h: 'The solution' },
      { p: 'The network is a pilot of three refrigerated stations built at existing community facilities. Each one holds 500 L of fresh food at 2 to 5°C, logs its temperature every 5 minutes and alerts staff if it starts to warm up. It costs $450,000 to build and $75,000 a year to run.' },
      { p: 'We turned that into a 15 slide story that starts with a simple problem, where you live decides what you eat, and only then gets into how the stations work.' },
      { img: '/archive/mec-2026-slide.jpg', alt: 'Slide showing a cutaway drawing of a smart refrigerated station and its four main parts', caption: 'One of our slides, inside a station' },
      { p: 'We also built a physical model of a station, so people could see the idea in front of them instead of only on a screen.' },
      { h: 'The moment' },
      { p: 'Our abstract and slides were due on Friday night, and on Sunday, November 8 we presented. We had up to 20 minutes, followed by 5 minutes of questions from judges playing members of the community.' },
      { p: 'When the rankings came out, VIP Communications was second. Again.' },
      { h: 'The takeaway' },
      { p: 'Engineering is not only building solutions. It is explaining them well enough that the people they are for understand why they matter. Being technical is one half of it, and being understood is the other.' },
      { p: 'Thank you to Rhakesh for being the best partner two years running, and to the MEC organizers, judges and volunteers for putting the weekend together.' },
    ],
  },
  {
    slug: 'niagara-2026',
    title: 'kilometre 35',
    when: "oct '26",
    text: 'four months of training, 42.2 km and a left foot that had other plans.',
    body: [
      { p: 'four months of training, 42.2 km and a left foot that had other plans.' },
      { img: '/archive/niagara-run.jpg', alt: 'Ritesh smiling as he runs in a black top with bib 936 and pink shoes', caption: 'Bib 936, Niagara Falls Marathon 2026' },
      { h: 'The beginning' },
      { p: 'On June 16 I signed up for the Niagara Falls Marathon. Race day was October 25, which gave me about four months to get ready for 42.2 km.' },
      { img: '/archive/niagara-expo.jpg', alt: 'Ritesh holding a race bag in front of a large map of the marathon route', caption: 'At the expo, before I knew what kilometre 35 had in store' },
      { h: 'The training' },
      { p: 'Since mid June it was early morning runs and late night sessions, fitted around university and my summer job as FYA Lead at the First-Year Engineering Office.' },
      { p: 'There were days I was exhausted, days I questioned whether I had it in me and plenty of runs that tested my patience.' },
      { h: 'The race' },
      { p: 'The gun went at 8:15. The course leaves from Fallsview, follows the Niagara River toward Fort Erie and comes back to finish in Niagara Falls. Almost 5,000 runners from more than 50 countries were there that weekend, and the weather was perfect.' },
      { img: '/archive/niagara-start.jpg', alt: 'A crowd of runners heading toward a footbridge at sunrise with mist rising behind it', caption: 'The first few minutes, running toward the mist' },
      { p: 'The early part went well. I went through 11 km in 1:13, about 6:40 per km, and 21.5 km in 2:25.' },
      { h: 'Kilometre 35' },
      { p: 'The second half was a different race. I cramped up badly and at kilometre 35 my left foot gave out. Running was no longer an option.' },
      { p: 'The race I had spent months preparing for suddenly looked nothing like the one I had imagined. But I was not ready to stop, so I walked. Kilometre after kilometre, step after step.' },
      { h: 'The finish' },
      { img: '/archive/niagara-finish.jpg', alt: 'Ritesh running under the blue finish line arch', caption: 'The finish line' },
      { p: 'I had trained to run the whole thing and ended up walking the final stretch, but I finished what I started.' },
      { p: 'The same day gave me new personal bests on Strava at every distance from 10 km to 30 km, including a 2:17:03 half marathon.' },
      { img: '/archive/niagara-medal.jpg', alt: 'Ritesh wearing his finisher medal and holding a banana on a sunny street', caption: 'Medal, banana and very tired legs' },
      { h: 'The takeaway' },
      { p: 'It is easy to stay committed when everything goes to plan. The real test comes when it does not. Perseverance is not about how fast you move, it is about refusing to give up.' },
      { p: 'Thank you to everyone who cheered along the course and to the organizers and volunteers who made the weekend happen.' },
    ],
  },
  {
    slug: 'frosh-2026',
    title: 'cut the strings',
    when: "sep '26",
    text: 'one week, three hats and a house full of pinocchios: frosh 2026.',
    body: [
      { p: 'one week, three hats and a house full of pinocchios: frosh 2026.' },
      { img: '/archive/frosh-leaders.jpg', alt: 'A group of orientation leaders in patched coveralls posing in a lecture hall', caption: 'Coveralls on, Frosh 2026' },
      { h: 'Three hats' },
      { p: 'Frosh 2026 ran from August 31 to September 4 with a Shrek theme and eight houses. Mine was House Pinocchio, where I was captain.' },
      { p: 'I was also a Logs Director for the week and the FYA Lead at the First-Year Engineering Office. That meant moving between a house, a logistics team and a team of First-Year Ambassadors, often on the same day.' },
      { p: 'The FYA side had started long before. Our ambassadors spent the summer running EngTech, EngMentor, EngSports, EngArts and Better Than a GPS for incoming students.' },
      { img: '/archive/frosh-logs.jpg', alt: 'Pink bandanas stencilled with the word LOGS drying on a table', caption: 'Logs bandanas, ready before the week started' },
      { h: 'Monday' },
      { p: 'The week opened with Academic Orientation in the Kerr Hall gym. A year earlier I had spoken there as a First-Year Ambassador. This time I walked out to MC it.' },
      { img: '/archive/frosh-mc.jpg', alt: 'Ritesh in a purple First-Year Ambassador shirt speaking at a podium', caption: 'MCing Academic Orientation' },
      { p: 'The rest of the day had campus tours, the Engineering Expo, the My EngMentor meetup and an egg launch in the Quad.' },
      { h: 'Tuesday' },
      { p: 'Purpling in the morning, followed by a parade to Centre Island and a BBQ. We wrapped up the night by leaving the space clean and making sure froshies got back to Union.' },
      { h: 'Wednesday' },
      { p: 'The day featured the cardboard boat race and the Havenger Scunt. When the rain arrived, we moved indoors, and our froshies stayed engaged despite the change in plans.' },
      { p: 'That evening the First-Year Engineering Office also hosted Parent Info Night for the families of incoming students.' },
      { h: 'Thursday' },
      { p: 'Thursday brought the free for all games, the game show and House Games. I helped organize House Games, from planning through to the equipment each game needed.' },
      { img: '/archive/frosh-house.jpg', alt: 'A selfie of six smiling leaders in coveralls in a busy lecture hall', caption: 'Some of the crew between events' },
      { h: 'Friday' },
      { p: 'Shinerama, our fundraiser for Cystic Fibrosis Canada, with booths along Gould Street. On the logs side, I helped keep the booths supplied and helped with the cleanup at the end of the day.' },
      { p: 'The week closed with the Iron Pin Ceremony.' },
      { h: 'The takeaway' },
      { p: 'Nobody runs a week like this alone. The best thing I could do in all three roles was trust the people around me, give them room and cheer the loudest when they ran with it.' },
      { p: 'Thank you to my co captain, the House Pinocchio leaders, the logistics team, our First-Year Ambassadors and EngSOC. And to every froshie who brought the energy all week.' },
    ],
  },
  {
    slug: 'fya-lead-summer-2026',
    title: 'my summer as fya lead',
    when: "aug '26",
    text: 'from first-year ambassador to fya lead: a summer spent getting incoming engineers ready for tmu.',
    body: [
      { p: 'from first-year ambassador to fya lead: a summer spent getting incoming engineers ready for tmu.' },
      { img: '/archive/fya-engtech.jpg', alt: 'First-Year Ambassadors in purple shirts standing behind tables of building supplies at EngTech', caption: 'First-Year Ambassadors at EngTech' },
      { h: 'From ambassador to lead' },
      { p: 'Last year I was a First-Year Ambassador with the First-Year Engineering Office. At Academic Orientation I spoke to the incoming class about time management, Study Halls and finding your feet.' },
      { p: 'This year I came back as the FYA Lead. The job changed from showing up for events to helping plan them and leading the team that runs them, with ambassadors drawn from all nine engineering programs.' },
      { h: 'Better Than a GPS' },
      { p: 'Our biggest pre-orientation event was on July 10, run with MUES. The goal was simple: help incoming students learn the campus and make friends before classes start.' },
      { p: 'Planning was finished a month ahead and we trained the ambassadors on the tour routes on June 29. I also reached out to engineering design teams to come and show students what they build.' },
      { img: '/archive/fya-gps.jpg', alt: 'A full tiered classroom of incoming students', caption: 'A full room before the campus tours' },
      { p: 'About 170 incoming students joined us on a very hot day. I opened with the welcome presentation alongside my co-organizer, then everyone split into teams for campus tours along two routes.' },
      { p: 'After the tours came a bingo scavenger hunt. Teams solved riddles to find places like the First-Year Engineering Office, the MUES office and Lake Devo, with a challenge at each stop, and we finished with tacos.' },
      { img: '/archive/fya-tour.jpg', alt: 'Ambassadors leading a group of students down the steps of the Student Learning Centre', caption: 'On the tour, outside the Student Learning Centre' },
      { h: 'EngTech and EngOnline' },
      { p: 'EngTech on August 5 was our design day. I explained the first challenge, where teams had 15 minutes to sketch technology for a storm disaster.' },
      { p: 'Then they built boats out of popsicle sticks, foam board and bottles, and loaded them with marbles to see whose stayed afloat.' },
      { p: 'On August 7 we ran EngOnline over Zoom for students who could not make it to campus, with breakout rooms, Codenames, a drawing game and Kahoot.' },
      { h: 'EngSports and EngArts' },
      { p: 'EngSports on August 11 took us to Regent Park for soccer, ultimate frisbee, tug of war and a relay race. I refereed the frisbee station.' },
      { img: '/archive/fya-engsports.jpg', alt: 'Two ambassadors in purple shirts posing on the grass at EngSports', caption: 'On the field at EngSports' },
      { p: 'EngArts on August 21 closed out the set with a dance warm up, a karaoke battle and a challenge to build a Disney character costume from paper, followed by a catwalk.' },
      { img: '/archive/fya-engarts.jpg', alt: 'The ambassador team posing together with one member wearing a handmade paper outfit', caption: 'The team at EngArts' },
      { p: 'Every event also made room for short talks from ambassadors on the First-Year Engineering Office, student life and how to get around TMU.' },
      { h: 'Getting ready for Academic Orientation' },
      { p: 'Everything led to August 31. I walked back into Academic Orientation, this time to MC it, and by then many first-years already knew an ambassador by name.' },
      { h: 'The takeaway' },
      { p: 'Leading is different from taking part. The best thing I learned was to trust the team, give them room and cheer the loudest when they run with it.' },
      { p: 'Thank you to the First-Year Ambassadors, the First-Year Engineering Office, MUES and every design team and Frosh leader who came out to help.' },
    ],
  },
]

const entryFromHash = () => archive.find((a) => window.location.hash === `#archive/${a.slug}`)

function Archive() {
  const [entry, setEntry] = useState(entryFromHash)

  useEffect(() => {
    const onHash = () => setEntry(entryFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  if (entry) {
    return (
      <article className="archive entry">
        <a className="entry-back mono" href="#archive">← all entries</a>
        <h2>{entry.title}</h2>
        <span className="entry-when mono">{entry.when}</span>
        {entry.body.map((b) => {
          if (b.img) {
            return (
              <figure key={b.img}>
                <img src={b.img} alt={b.alt} />
                <figcaption className="mono">{b.caption}</figcaption>
              </figure>
            )
          }
          return b.h ? <h3 key={b.h}>{b.h}</h3> : <p key={b.p}>{b.p}</p>
        })}
      </article>
    )
  }

  return (
    <div className="archive">
      {archive.map((a) => (
        <a className="archive-row" key={a.slug} href={`#archive/${a.slug}`}>
          <div className="archive-head">
            <h2>{a.title}</h2>
            <span className="mono">{a.when}</span>
          </div>
          <p>{a.text}</p>
        </a>
      ))}
    </div>
  )
}

const panels = { work: Work, experience: Experience, skills: Skills, writing: Writing, archive: Archive }

function App() {
  const fromHash = () => {
    const h = window.location.hash.replace('#', '').split('/')[0]
    return menu.some((m) => m.id === h) ? h : null
  }
  const [open, setOpen] = useState(fromHash)

  const show = (id) => { window.history.pushState(null, '', `#${id}`); setOpen(id) }
  const close = () => { window.history.pushState(null, '', window.location.pathname); setOpen(null) }

  useEffect(() => {
    const onHash = () => setOpen(fromHash())
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const Panel = open ? panels[open] : null
  const tabs = [{ id: null, title: 'about' }, ...menu.map((m) => ({ id: m.id, title: m.title.toLowerCase() }))]

  return (
    <div className="page">
      <header className="topbar">
        <nav className="topbar-nav" aria-label="Contact links">
          <a className="icon-link" href={links.email} aria-label="Email" title="Email"><Icon name="email" /></a>
          <a className="icon-link" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
          <a className="icon-link" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
          <a className="icon-link" href="/links" aria-label="Links" title="Links"><Icon name="link" /></a>
        </nav>
      </header>

      {Panel ? (
        <main className="view" key={open}>
          <h1 className="view-title">{menu.find((m) => m.id === open).title}</h1>
          <Panel />
        </main>
      ) : (
        <main className="landing">
          <section className="hero">
            <h1>Ritesh Nallapareddy</h1>
            <div className="did about-me mono">
              <div className="did-label">about me:</div>
            </div>
            <ul className="about mono">
              <li>software engineering student at <Org logo={tmuLogo} href="https://www.torontomu.ca/">toronto metropolitan university</Org></li>
              <li>vp corporate relations for <Org logo={muesLogo} href="https://mues.ca/">mues</Org></li>
              <li>first year ambassador lead at <Org logo={fyeoLogo} invert href="https://www.torontomu.ca/first-year-engineering-office/">first-year engineering office</Org></li>
            </ul>
            <div className="did mono">
              <div className="did-label">stuff i've done:</div>
              <ul className="about">
                {highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </section>
          <FloorPanel />
        </main>
      )}

      <nav className="tabs" aria-label="Pages">
        {tabs.map((t) => (
          <button key={t.title} className={(open || null) === t.id ? 'tab on' : 'tab'} onClick={() => (t.id ? show(t.id) : close())}>{t.title}</button>
        ))}
      </nav>
      <footer className="copyright">© {new Date().getFullYear()} Ritesh Nallapareddy</footer>
    </div>
  )
}

export default App
