import PublicationCard from '@/components/PublicationCard'
import { PUBLICATIONS } from '@/data/publications'

const year = (date: string) => Number(date.match(/\d{4}/)?.[0] || 0)
const published = PUBLICATIONS.filter(p => p.status === 'published').sort((a, b) => year(b.year) - year(a.year))
const manuscripts = PUBLICATIONS.filter(p => p.status === 'under-review')

export default function PublicationsSection() {
  return (
    <section id="publications" className="section" aria-labelledby="publications-heading">
      <div className="section-heading publication-heading">
        <h2 id="publications-heading">Publications</h2>
        <span>Published work</span>
      </div>
      <div className="publication-list">{published.map(pub => <PublicationCard key={pub.id} pub={pub} />)}</div>
      {manuscripts.length > 0 && <div className="manuscripts">
        <h3 className="manuscript-heading">Manuscript{manuscripts.length > 1 ? 's' : ''} under review</h3>
        {manuscripts.map(pub => <PublicationCard key={pub.id} pub={pub} />)}
      </div>}
    </section>
  )
}
