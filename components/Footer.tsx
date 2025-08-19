export default function Footer() {
  return (
    <footer className="border-t py-10 text-sm text-slate-500">
      <div className="container">
        © 2025 My Science Blog ·{' '}
        <a href="/feed" className="underline hover:text-slate-700">RSS</a> ·{' '}
        <a href="/sitemap.xml" className="underline hover:text-slate-700">Sitemap</a>
      </div>
    </footer>
  )
}
