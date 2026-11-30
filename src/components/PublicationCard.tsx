import type { Publication } from '@/data/publications'

export default function PublicationCard({ pub }: { pub: Publication }) {
  const authorParts = pub.authors.split(/(N\. Acharjee)/g)
  return (
    <article className="publication" aria-labelledby={`publication-${pub.id}`}>
      <h3 id={`publication-${pub.id}`}>{pub.title}</h3>
      <p className="publication-authors">{authorParts.map((part, i) => part === 'N. Acharjee' ? <strong key={i}>{part}</strong> : part)}</p>
      <p className="publication-venue">
        <cite>{pub.status === 'under-review' ? 'Submitted manuscript' : pub.venue}</cite>, {pub.year}
        {pub.doi && <><span className="link-separator" aria-hidden="true"> · </span><a href={pub.doi} target="_blank" rel="noreferrer" aria-label={`Read paper: ${pub.title}`}>Paper</a></>}
      </p>
    </article>
  )
}
