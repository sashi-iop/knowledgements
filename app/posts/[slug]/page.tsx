import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkMath from 'remark-math'
import remarkGfm from 'remark-gfm'
import rehypeKatex from 'rehype-katex'
import rehypePrism from 'rehype-prism-plus'
import { getAllPosts, getPostBySlug } from '@/lib/posts'

function formatDate(dateString: string) {
  const d = new Date(dateString)
  const year = d.getUTCFullYear()
  const month = String(d.getUTCMonth() + 1).padStart(2, '0')
  const day = String(d.getUTCDate()).padStart(2, '0')
  return `${day}/${month}/${year}` // always deterministic DD/MM/YYYY
}

export default function PostPage({ params }:{ params:{ slug:string }}) {
  const { meta, content } = getPostBySlug(params.slug)
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <p className="text-sm text-slate-500">
        {formatDate(meta.date)} · {(meta.tags || []).map((t:string) => (
          <span key={t} className="mr-1">#{t}</span>
        ))}
      </p>
      <h1>{meta.title}</h1>
      <MDXRemote
        source={content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkMath, remarkGfm],
            rehypePlugins: [rehypeKatex, rehypePrism]
          }
        }}
      />
      <p>
        <a href="/" className="inline-block mt-4 bg-blue-600 text-white px-3 py-1.5 rounded-lg no-underline">
          ← Back to Home
        </a>
      </p>
    </article>
  )
}

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}
