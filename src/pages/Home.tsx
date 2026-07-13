import { ArrowRight, BrainCircuit, ClipboardCheck, Download, Mail, MapPin, Phone, Search, Workflow } from 'lucide-react'
import { type ReactNode, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'

const skills = [
  { icon: Search, title: '需求分析', text: '用户访谈、竞品分析、业务流程梳理、需求拆解与MVP范围定义。' },
  { icon: Workflow, title: '流程与原型', text: '业务流程图、页面流转图、线框原型和核心交互设计。' },
  { icon: ClipboardCheck, title: 'PRD与验收', text: '功能规则、字段设计、异常场景、测试用例与验收标准。' },
  { icon: BrainCircuit, title: 'AI功能设计', text: 'AI追问补全、结构化提取、智能分类、人工确认与异常转人工。' },
]

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('is-visible'); observer.disconnect() }
    }, { threshold: 0.12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`scroll-reveal ${className}`}>{children}</div>
}

function BrowserMockup({ index, className }: { index: number; className: string }) {
  const project = projects[index]
  return <Link to={`/projects/${project.slug}`} className={`glass-card group absolute overflow-hidden rounded-[24px] p-2 transition-all duration-500 hover:-translate-y-2 ${className}`} aria-label={`查看${project.name}`}>
    <div className="overflow-hidden rounded-[18px] bg-white/80">
      <div className="flex h-8 items-center gap-1.5 border-b border-slate-200/70 px-3"><span className="h-2 w-2 rounded-full bg-red-300"/><span className="h-2 w-2 rounded-full bg-amber-300"/><span className="h-2 w-2 rounded-full bg-emerald-300"/><span className="ml-2 h-3 flex-1 rounded-full bg-slate-100"/></div>
      <div className="aspect-video bg-slate-100"><img src={project.coverUrl} alt={`${project.name}封面`} className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]" onError={event => { event.currentTarget.style.display = 'none' }}/></div>
    </div>
  </Link>
}

export default function Home() {
  return <>
    <section className="relative min-h-[720px] overflow-hidden pb-24 pt-20 sm:pt-28 lg:flex lg:min-h-[820px] lg:items-center lg:py-24">
      <div className="absolute left-[54%] top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-blue-300/25 blur-[90px]"/>
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <div className="relative z-10 max-w-[620px]"><h1 className="text-[44px] font-bold leading-none tracking-[-0.045em] text-navy-900 sm:text-5xl">黄浩</h1><p className="mt-4 text-[22px] font-semibold tracking-[-0.025em] text-blue-600 sm:text-2xl">产品助理 / AI产品助理</p><p className="mt-6 max-w-[600px] text-[28px] font-bold leading-[1.3] tracking-[-0.035em] text-navy-900 sm:text-[32px]">把真实业务问题梳理清楚，做成可验证的产品方案</p><p className="mt-5 max-w-xl text-base leading-7 text-slate-600">产品设计与互联网交互背景，拥有1年新媒体及电商业务经验。已完成2个基于真实场景的AI产品实践，覆盖用户访谈、需求拆解、业务流程、原型、PRD与测试验收。</p><div className="mt-7 flex flex-wrap gap-3"><a href="#projects" className="button-primary">查看产品项目 <ArrowRight size={17}/></a><a href="/files/huanghao-resume.pdf" download className="button-secondary">下载简历 <Download size={17}/></a></div><div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"><div className="glass-card rounded-2xl p-4"><strong className="block text-2xl font-bold text-navy-900">2个</strong><span className="mt-1 block text-base text-slate-600">AI产品实践</span></div><div className="glass-card rounded-2xl p-4"><strong className="block text-2xl font-bold text-navy-900">12个</strong><span className="mt-1 block text-base text-slate-600">核心原型页面</span></div><div className="glass-card rounded-2xl p-4"><strong className="block text-xl font-bold text-navy-900">PRD+</strong><span className="mt-1 block text-base text-slate-600">测试验收</span></div><div className="glass-card rounded-2xl p-4"><strong className="block text-2xl font-bold text-navy-900">1个</strong><span className="mt-1 block text-base text-slate-600">交互Demo</span></div></div></div>
        <div className="relative mx-auto h-[360px] w-full max-w-[650px] sm:h-[470px] lg:h-[540px]"><BrowserMockup index={1} className="left-0 top-0 w-[82%] rotate-[-3deg]"/><BrowserMockup index={0} className="bottom-0 right-0 w-[84%] rotate-[2deg] shadow-[0_28px_80px_rgba(30,64,110,0.18)]"/></div>
      </div>
    </section>

    <section id="projects" className="scroll-mt-24 py-20 sm:py-28"><div className="container-page"><Reveal><div className="max-w-3xl"><p className="eyebrow">SELECTED WORK</p><h2 className="section-title text-4xl sm:text-5xl">项目作品</h2><p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">两个项目都来自真实工作或访谈场景，重点展示我如何发现问题、确定范围，并把方案推进到原型、PRD和测试验收。</p></div></Reveal>
      <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">{projects.map((project, index) => {
        const problem = project.sections[2].description
        const work = index === 0 ? project.sections[4].description : project.sections[1].description
        const output = project.sections[0].items?.[2] ?? ''
        return <Reveal key={project.slug}><article className={`grid items-center gap-9 lg:grid-cols-[1.22fr_1fr] lg:gap-12 ${index % 2 ? 'lg:grid-cols-[1fr_1.22fr] lg:[&_.case-image]:order-2 lg:[&_.case-copy]:order-1' : ''}`}>
          <Link to={`/projects/${project.slug}`} className="case-image glass-card group block overflow-hidden rounded-[32px] p-2.5 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(30,64,110,0.16)]"><div className="aspect-video overflow-hidden rounded-[24px] bg-slate-100/80"><img src={project.coverUrl} alt={`${project.name}封面`} className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.035]" onError={event => { event.currentTarget.style.display = 'none' }}/></div></Link>
          <div className="case-copy"><p className="eyebrow">0{index + 1} · {project.label}</p><h3 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-navy-900 sm:text-4xl">{project.name}</h3><p className="mt-5 text-base leading-8 text-slate-600">{project.intro}</p><div className="mt-6 grid gap-5"><div><p className="text-sm font-semibold text-navy-600">为什么做</p><p className="mt-1.5 text-base leading-7 text-slate-600">{problem}</p></div><div><p className="text-sm font-semibold text-navy-600">我做了什么</p><p className="mt-1.5 text-base leading-7 text-slate-600">{work}</p></div><div><p className="text-sm font-semibold text-navy-600">交付结果</p><p className="mt-1.5 text-base leading-7 text-slate-600">{output}</p></div></div><div className="mt-6 flex flex-wrap gap-2">{project.tags.slice(0, 3).map(tag => <span key={tag} className="rounded-full border border-white/80 bg-white/55 px-4 py-2 text-sm font-medium text-navy-700 backdrop-blur-xl">{tag}</span>)}</div><div className="mt-7 flex flex-wrap gap-3"><Link to={`/projects/${project.slug}`} className="button-primary group">查看完整方案 <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1"/></Link>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">体验Demo <ArrowRight size={16}/></a>}</div></div>
        </article></Reveal>
      })}</div>
    </div></section>

    <section className="border-y border-white/60 bg-white/20 py-20 backdrop-blur-sm sm:py-28"><div className="container-page"><Reveal><p className="eyebrow">CORE SKILLS</p><h2 className="section-title text-4xl sm:text-5xl">我能承担的产品工作</h2><div className="mt-12 grid gap-6 sm:grid-cols-2">{skills.map(({icon: Icon, title, text}, index) => <div key={title} className="glass-card rounded-[28px] p-7 sm:p-9"><div className="flex items-start justify-between gap-4"><div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/80 bg-white/55 p-3.5 text-navy-700 shadow-sm"><Icon size={24}/></div><span className="text-sm font-semibold text-slate-400">0{index + 1}</span></div><h3 className="mt-7 text-2xl font-bold tracking-[-0.025em] text-navy-900">{title}</h3><p className="mt-3 text-base leading-7 text-slate-600">{text}</p></div>)}</div></Reveal></div></section>

    <section id="about" className="scroll-mt-24 py-16 sm:py-24"><div className="container-page"><Reveal><div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20"><div><p className="eyebrow">EXPERIENCE</p><h2 className="section-title text-4xl sm:text-5xl">工作经历</h2><p className="mt-5 text-base leading-8 text-slate-600">这些一线经历让我持续接触用户反馈、竞品信息和实际协作流程，也成为两个产品项目的真实来源。</p></div><div className="relative space-y-10 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-blue-500 before:to-blue-100"><article className="relative pl-10"><span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-4 border-blue-100 bg-blue-600"/><p className="text-sm font-semibold text-navy-600">2025.06—2026.05</p><h3 className="mt-2 text-2xl font-bold text-navy-900">营康大昌（厦门）医疗科技有限公司</h3><p className="mt-1 text-sm font-medium text-slate-500">新媒体运营</p><p className="mt-4 text-base leading-8 text-slate-600">围绕医疗营养产品收集用户评论、竞品内容和传播反馈，提炼用户关注点与产品卖点；独立推进选题、脚本、拍摄、剪辑和发布，并从实际素材管理流程中发现问题，进一步形成AI本地素材管理产品方案。</p></article><article className="relative pl-10"><span className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-4 border-blue-100 bg-blue-600"/><p className="text-sm font-semibold text-navy-600">2025.02—2025.06</p><h3 className="mt-2 text-2xl font-bold text-navy-900">厦门矩阵方舟国际贸易有限公司</h3><p className="mt-1 text-sm font-medium text-slate-500">跨境电商运营实习</p><p className="mt-4 text-base leading-8 text-slate-600">协助商品上架、详情页优化和卖点梳理，收集竞品页面、价格及用户评价；跟进客户咨询与售后反馈，归纳高频问题并协助页面和运营内容优化。</p></article></div></div></Reveal></div></section>

    <section id="contact" className="scroll-mt-24 pb-16 sm:pb-24"><div className="container-page"><Reveal><div className="glass-card relative overflow-hidden rounded-[32px] px-7 py-12 sm:px-12 sm:py-14"><div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-300/25 blur-3xl"/><div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"><div><p className="eyebrow">CONTACT</p><h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-navy-900 sm:text-4xl">欢迎和我聊聊</h2><p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">我正在寻找产品助理 / AI产品助理相关机会。如果你觉得这些项目与团队方向有些契合，也欢迎和我聊聊你们正在解决的问题。</p><div className="mt-7 flex flex-wrap gap-3"><a href="/files/huanghao-resume.pdf" download className="button-primary">下载简历 <Download size={16}/></a><a href="mailto:1803302561@qq.com" className="button-secondary">邮件联系 <Mail size={16}/></a></div></div><div className="space-y-3 text-sm text-slate-600"><a href="mailto:1803302561@qq.com" className="flex items-center gap-3 hover:text-navy-700"><Mail size={18} className="text-blue-600"/> 1803302561@qq.com</a><a href="tel:18006011759" className="flex items-center gap-3 hover:text-navy-700"><Phone size={18} className="text-blue-600"/> 18006011759</a><p className="flex items-center gap-3"><MapPin size={18} className="text-blue-600"/> 厦门</p></div></div></div></Reveal></div></section>
  </>
}
