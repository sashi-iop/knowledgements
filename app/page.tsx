import { getAllPosts } from '@/lib/posts'
import PostCard from '@/components/PostCard'
import Search from '@/components/Search'
// import remarkGfm from 'remark-gfm'
export default function Home(){
  const posts = getAllPosts()
  return (<div className="space-y-8">
    <section><div className="text-sm uppercase tracking-wide text-slate-500">Education · Research · Technology</div>
    <h1 className="text-3xl md:text-4xl font-bold">Science that’s clear, rigorous, and hands-on.</h1></section>
    <Search posts={posts}/>
    <section className="grid md:grid-cols-2 gap-4">{posts.map(p=>(<PostCard key={p.slug} {...p}/>))}</section>
  </div>)
}
