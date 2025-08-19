import Link from 'next/link'

export default function PostCard({
  title,
  date,
  tags,
  excerpt,
  slug
}: {
  title: string
  date: string
  tags: string[]
  excerpt?: string
  slug: string
}) {
  // Always format date in UTC to avoid hydration mismatch
  const d = new Date(date)
  const day = String(d.getUTCDate()).padStart(2, '0')
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const year = d.getUTCFullYear()
  const formattedDate = `${day}/${month}/${year}`

  return (
    <article className="card">
      <Link href={`/posts/${slug}`}>
        <h3 className="text-xl font-semibold mb-1">{title}</h3>
      </Link>
      <div className="text-sm text-slate-500 mb-2">
        {formattedDate} ·{' '}
        {tags.map((t) => (
          <span key={t} className="mr-1">#{t}</span>
        ))}
      </div>
      {excerpt ? <p className="mb-3">{excerpt}</p> : null}
      <Link
        className="inline-block bg-blue-600 text-white px-3 py-1.5 rounded-lg"
        href={`/posts/${slug}`}
      >
        Read →
      </Link>
    </article>
  )
}

