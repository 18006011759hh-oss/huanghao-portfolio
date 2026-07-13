import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const nav = [{ label: '首页', to: '/' }, { label: '项目作品', to: '/#projects' }, { label: '工作经历', to: '/#about' }, { label: '联系我', to: '/#contact' }]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  return <div className="min-h-screen overflow-hidden">
    <header className="sticky top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-6xl rounded-2xl border border-white/80 bg-white/65 shadow-[0_10px_35px_rgba(30,64,110,0.10)] backdrop-blur-2xl sm:top-4">
      <div className="flex h-16 items-center justify-between px-5 sm:px-7">
        <Link to="/" className="text-lg font-bold tracking-tight text-navy-900" onClick={() => setOpen(false)}>黄浩<span className="ml-2 font-normal text-slate-400">Portfolio</span></Link>
        <nav className="hidden items-center gap-7 md:flex">{nav.map(item => <Link key={item.label} to={item.to} className="text-sm font-medium text-slate-600 hover:text-navy-700">{item.label}</Link>)}</nav>
        <button className="rounded-md p-2 text-navy-900 md:hidden" aria-label="切换导航" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
      {open && <nav className="border-t border-white/70 bg-white/40 px-5 py-3 backdrop-blur-2xl md:hidden">{nav.map(item => <Link key={item.label} to={item.to} className="block py-3 text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>}
    </header>
    <main key={location.pathname} className="page-enter">{children}</main>
    <footer className="border-t border-white/70 bg-white/30 py-8 backdrop-blur-xl"><div className="container-page flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:justify-between"><span>© 2026 黄浩 · 产品作品集</span><span>把问题想清楚，把方案做扎实。</span></div></footer>
  </div>
}
