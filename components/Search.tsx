'use client'
import { useEffect, useMemo, useState } from 'react'
import FlexSearch from 'flexsearch'

export default function Search({posts}:{posts:{title:string,slug:string,date:string,tags:string[],excerpt?:string}[]}){
  const [q,setQ]=useState(''); 
  const [res,setRes]=useState(posts)
  const idx=useMemo(()=>{
    const i=new (FlexSearch as any).Index({tokenize:'forward',preset:'match'}); 
    posts.forEach((p,k)=>i.add(k,[p.title,p.excerpt,...(p.tags||[])].join(' '))); 
    return i
  },[posts])
  useEffect(()=>{
    if(!q){setRes(posts);return} 
    const m=(idx as any).search(q); 
    setRes(m.map((i:number)=>posts[i])) 
  },[q,idx,posts])
  return (
    <div className="space-y-3">
      <input 
        value={q} 
        onChange={e=>setQ(e.target.value)} 
        placeholder="Search posts..." 
        className="w-full border rounded-xl px-4 py-2 bg-white dark:bg-slate-900"
      />
      <div className="grid md:grid-cols-2 gap-4">
        {res.map(p=>(
          <a key={p.slug} href={`/posts/${p.slug}`} className="card">
            <div className="text-lg font-semibold">{p.title}</div>
            <div className="text-sm text-slate-500">
              {(() => {
                const d = new Date(p.date)
                const day = String(d.getUTCDate()).padStart(2, '0')
                const month = String(d.getUTCMonth() + 1).padStart(2, '0')
                const year = d.getUTCFullYear()
                return `${day}/${month}/${year}`
              })()} · {(p.tags||[]).join(', ')}
            </div>
            {p.excerpt ? <p className='mt-1'>{p.excerpt}</p> : null}
          </a>
        ))}
      </div>
    </div>
  )
}
