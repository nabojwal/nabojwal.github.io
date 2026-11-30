import cv from '@/imports/CV_GE_Nabojwal.pdf'
const links = [{ id: 'home', label: 'Home' }, { id: 'research', label: 'Research' }, { id: 'publications', label: 'Publications' }]

export default function Navbar({ active }: { active: string }) {
  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Main navigation">
        <a className="nav-name" href="#home">Nabojwal Acharjee</a>
        <div className="nav-links">
          {links.map(link => <a key={link.id} href={`#${link.id}`} aria-current={active === link.id ? 'location' : undefined}>{link.label}</a>)}
          <a href={cv} target="_blank" rel="noreferrer" aria-label="CV (PDF, opens in a new tab)">CV</a>
        </div>
      </nav>
    </header>
  )
}
