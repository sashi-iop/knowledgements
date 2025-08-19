import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
export default function TagsPage(){
  const posts = getAllPosts(); const map=new Map<string,number>(); posts.forEach(p=>(p.tags||[]).forEach(t=>map.set(t,(map.get(t)||0)+1)))
  return (<div className="space-y-6"><h1 className="text-2xl font-bold">Tags</h1><div className="flex flex-wrap gap-2">
    {[...map.entries()].sort().map(([tag,count])=>(<Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="card"><span className="font-semibold">#{tag}</span> <span className="text-slate-500">({count})</span></Link>))}
  </div></div>)
}
