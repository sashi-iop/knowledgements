import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'
export default function TagPage({ params }:{ params:{ tag:string }}){
  const tag = decodeURIComponent(params.tag)
  const posts = getAllPosts().filter(p=>(p.tags||[]).includes(tag))
  return (<div className="space-y-4"><h1 className="text-2xl font-bold">#{tag}</h1><ul className="list-disc pl-5 space-y-1">
    {posts.map(p=>(<li key={p.slug}><Link href={`/posts/${p.slug}`}>{p.title}</Link> <span className="text-slate-500">— {new Date(p.date).toLocaleDateString()}</span></li>))}
  </ul></div>)
}
export async function generateStaticParams(){ const posts=getAllPosts(); const tags=Array.from(new Set(posts.flatMap(p=>p.tags||[]))); return tags.map(t=>({tag:encodeURIComponent(t)})) }
