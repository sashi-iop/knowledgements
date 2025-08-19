import './globals.css'
import { ThemeProvider } from 'next-themes'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
export const metadata = { title: 'My Science Blog', description: 'Physics, statistics, and research powered by technology.' }
export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (<html lang="en" suppressHydrationWarning><body><ThemeProvider attribute="class" defaultTheme="system" enableSystem>
    <Header /><main className="container py-8">{children}</main><Footer /></ThemeProvider></body></html>)
}
