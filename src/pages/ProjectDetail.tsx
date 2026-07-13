import { ArrowLeft, CheckCircle2, Download, ExternalLink } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { projects, type Project, type ProjectSection } from '../data/projects'

function getModules(project: Project): ProjectSection[] {
  const s = project.sections
  return [
    { title: '项目背景', description: s[1].description },
    { title: '核心问题', description: s[2].description, items: s[2].items },
    { title: '方案设计', description: s[3].description, items: s[3].items },
    { title: '核心流程与原型', description: `${s[4].description} ${s[5].description}` },
    { title: 'PRD与测试', description: s[6].description },
    { title: '项目复盘', description: s[s.length - 1].description },
  ]
}

function ContentCard({ index, section }: { index: number; section: ProjectSection }) {
  return <article className="glass-card rounded-[28px] p-6 sm:p-8">
    <div className="flex items-start gap-5"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">{String(index + 1).padStart(2, '0')}</span><div><h2 className="text-xl font-bold tracking-[-0.02em] text-navy-900 sm:text-2xl">{section.title}</h2><p className="mt-4 text-base leading-8 text-slate-600">{section.description}</p>{section.items && <ul className="mt-5 space-y-3">{section.items.map(item => <li key={item} className="flex gap-3 text-base leading-7 text-slate-600"><CheckCircle2 size={19} className="mt-1 shrink-0 text-blue-600"/><span>{item}</span></li>)}</ul>}</div></div>
  </article>
}

function PdfArea({ name, pdfUrl, demoUrl }: { name: string; pdfUrl: string; demoUrl: string }) {
  return <section className="glass-card mb-20 rounded-[30px] p-6 sm:p-9"><div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div><p className="eyebrow">FULL CASE STUDY</p><h2 className="mt-3 text-2xl font-bold text-navy-900">完整PDF在线查看</h2><p className="mt-2 text-base leading-7 text-slate-600">桌面端可直接浏览完整方案，手机端建议在新窗口打开或下载后查看。</p></div><div className="flex flex-wrap gap-3"><a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="button-primary">新窗口打开PDF <ExternalLink size={16}/></a><a href={pdfUrl} download className="button-secondary">下载完整方案 <Download size={16}/></a>{demoUrl && <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">体验交互Demo <ExternalLink size={16}/></a>}</div></div><div className="mt-7 hidden overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 md:block"><object data={pdfUrl} type="application/pdf" className="h-[620px] w-full" aria-label={`${name}完整PDF`}><div className="flex min-h-56 flex-col items-center justify-center px-6 text-center text-slate-700"><p className="font-semibold">PDF加载失败或当前浏览器不支持内嵌查看。</p><a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm font-semibold text-navy-700 underline">请在新窗口打开PDF</a></div></object></div><p className="mt-5 rounded-xl bg-slate-100 px-4 py-3 text-sm leading-6 text-slate-600 md:hidden">手机端已隐藏内嵌预览，请使用上方按钮在新窗口查看或下载完整方案。</p></section>
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <Navigate to="/" replace />
  const modules = getModules(project)
  const overview = [
    ['项目类型', project.label],
    ['我的角色', '产品设计 / AI产品设计'],
    ['核心产出', project.sections[0].items?.[2] ?? '产品方案与核心原型'],
    ['当前状态', '方案已完成'],
  ]
  return <>
    <section className="relative border-b border-slate-200/70 bg-white/55 py-14 backdrop-blur-sm sm:py-20"><div className="container-page"><Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-900"><ArrowLeft size={16}/> 返回首页项目列表</Link><div className="mt-9 max-w-4xl"><p className="eyebrow">{project.label}</p><h1 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-navy-900 sm:text-5xl">{project.name}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{project.intro}</p>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="button-primary mt-7">体验交互Demo <ExternalLink size={16}/></a>}</div></div></section>
    <div className="container-page"><div className="glass-card my-10 aspect-video overflow-hidden rounded-[28px] p-2 sm:my-12"><div className="h-full overflow-hidden rounded-[22px] bg-slate-100"><img src={project.coverUrl} alt={`${project.name}项目封面`} className="h-full w-full object-contain" onError={event => { event.currentTarget.style.display = 'none' }}/></div></div>
      <section className="glass-card mb-10 rounded-[28px] p-6 sm:p-8"><p className="eyebrow">PROJECT OVERVIEW</p><h2 className="mt-3 text-2xl font-bold text-navy-900">项目概览</h2><div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{overview.map(([label, value]) => <div key={label} className="rounded-2xl border border-white bg-white/55 p-5"><p className="text-sm font-medium text-slate-500">{label}</p><p className="mt-2 text-base font-semibold leading-6 text-navy-900">{value}</p></div>)}</div></section>
      <section className="mb-12 grid gap-5 lg:grid-cols-2">{modules.map((section, index) => <ContentCard key={section.title} index={index} section={section}/>)}</section>
      <PdfArea name={project.name} pdfUrl={project.pdfUrl} demoUrl={project.demoUrl}/>
    </div>
  </>
}
