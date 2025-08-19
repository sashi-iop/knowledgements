import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
export type Post={slug:string,title:string,date:string,tags:string[],excerpt?:string}
const DIR=path.join(process.cwd(),'content','posts')
export function getPostSlugs(){ return fs.readdirSync(DIR).filter(f=>/\.mdx?$/.test(f)) }
export function getPostBySlug(slug:string){
  const real=slug.replace(/\.mdx?$/,''); const mdx=path.join(DIR,real+'.mdx'); const md=path.join(DIR,real+'.md');
  const full=fs.existsSync(mdx)?mdx:md; const file=fs.readFileSync(full,'utf8'); const {data,content}=matter(file)
  return { slug:real, meta:{ title:data.title??real, date:data.date??new Date().toISOString(), tags:data.tags??[], excerpt:data.excerpt??'' }, content }
}
export function getAllPosts():Post[]{ return getPostSlugs().map(s=>{const {meta}=getPostBySlug(s); return {slug:s.replace(/\.mdx?$/,''),...meta}}).sort((a,b)=>+new Date(b.date)-+new Date(a.date)) }
