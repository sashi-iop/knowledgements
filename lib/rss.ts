import { getAllPosts } from './posts'
export function buildRSS({siteUrl}:{siteUrl:string}){
  const items=getAllPosts().map(p=>`<item><title>${p.title}</title><link>${siteUrl}/posts/${p.slug}</link><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${p.excerpt||''}</description></item>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>My Science Blog</title><link>${siteUrl}</link><description>Physics & research</description>${items}</channel></rss>`
}
