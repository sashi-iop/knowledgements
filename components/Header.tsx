'use client'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <header className="bg-slate-900 text-white">
      <div className="container py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <img src="/favicon.svg" className="w-7 h-7" alt="Logo" />
          <span>My Science Blog</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/tags">Tags</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <button
            className="border border-white/30 rounded-lg px-2 py-1"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            {mounted ? (theme === 'dark' ? '☀' : '☾') : '☾'}
          </button>
        </nav>
      </div>
    </header>
  )
}
