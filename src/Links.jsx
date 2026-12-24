import './Links.css'

const svg = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

const items = [
  {
    label: 'Instagram (@riteshiscorps)',
    href: 'https://www.instagram.com/riteshiscorps/',
    icon: <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7v.01" /></svg>,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ritesh-nallapareddy/',
    icon: <svg {...svg}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.5 1-2 2-2s2 .7 2 2v3" /></svg>,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/RiteshNallapareddy',
    icon: <svg {...svg}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>,
  },
  { label: 'Personal Website (riteshnallapareddy.vercel.app)', href: '/' },
]

export default function Links() {
  return (
    <main className="links-page">
      <div className="links-photo" role="img" aria-label="Photo placeholder" />
      <h1>ritesh nallapareddy</h1>
      <p>software engineering at toronto metropolitan university<br />vp corporate relations for mues | first year ambassador lead</p>
      <hr />
      <ul>
        {items.map((l) => (
          <li key={l.label}>
            <a href={l.href} {...(l.href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
              {l.icon}<span>{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
