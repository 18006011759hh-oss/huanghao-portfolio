export type ProjectSection = { title: string; description: string; items?: string[] }

export type Project = {
  slug: string
  name: string
  label: string
  summary: string
  intro: string
  tags: string[]
  coverUrl: string
  pdfUrl: string
  demoUrl: string
  sections: ProjectSection[]
}

export const projects: Project[] = [
  {
    slug: 'material-manager',
    name: 'AI本地素材管理助手',
    label: 'AI 工具 · 桌面端',
    summary: '面向短视频剪辑团队，通过素材状态同步、AI辅助分类和本地文件整理，降低素材查找与误用成本。',
    intro: '从真实的新媒体素材协作场景出发，设计一套兼顾本地文件安全、团队状态同步与 AI 辅助整理的素材管理方案。',
    tags: ['真实工作场景', '双角色流程', '6个核心页面', 'PRD', '交互Demo'],
    coverUrl: '/images/material-manager-cover.png',
    pdfUrl: '/files/material-manager.pdf',
    demoUrl: 'https://material-manager-demo-huanghao-portfolio-d5c01ca8a93fe.webapps.tcloudbase.com/',
    sections: [
      { title: '项目概览', description: '项目聚焦短视频剪辑团队的素材接收、整理、查找与复用环节，通过本地文件管理和轻量协作机制，减少重复沟通与素材误用。', items: ['目标用户：新媒体运营与视频剪辑人员', '核心场景：素材入库、分类、检索、状态确认与版本管理', '主要产出：业务流程、核心原型、PRD与测试方案'] },
      { title: '项目背景', description: '在新媒体工作中，素材通常通过聊天工具、网盘和本地文件夹流转。文件命名、版本与使用状态缺少统一标准，随着项目增多，素材查找和确认成本持续上升。' },
      { title: '核心问题', description: '通过梳理运营与剪辑两个角色的实际工作过程，确认影响效率的关键问题。', items: ['素材散落在不同目录，依赖个人记忆定位', '文件状态不同步，容易使用未确认或过期版本', '人工分类和重命名重复度高，难以长期坚持'] },
      { title: '产品方案', description: '以本地素材库为核心，结合状态同步、AI辅助分类与批量整理能力，形成从素材接收到交付复用的完整工作台。', items: ['统一素材入口与目录规则', '按项目、类型和状态组合筛选', 'AI生成分类建议，由用户确认后执行'] },
      { title: '核心流程', description: '围绕运营上传与剪辑使用两类角色，设计素材入库、AI识别、人工确认、状态更新和检索复用的双角色流程。' },
      { title: '核心原型', description: '完成素材总览、素材导入、AI分类确认、素材详情、状态管理和搜索结果等6个核心页面，覆盖主要任务路径与异常反馈。' },
      { title: 'PRD与测试', description: 'PRD明确素材字段、状态规则、筛选逻辑、AI建议确认机制及异常处理；测试方案覆盖重复文件、路径失效、识别失败和批量操作等场景。' },
      { title: '项目复盘', description: 'AI的价值不只是自动分类，更重要的是减少用户维护规则的负担。后续应通过真实素材量级测试识别准确率，并持续优化人工确认成本。' },
    ],
  },
  {
    slug: 'repair-ai',
    name: '商场 / 园区报事报修AI小程序',
    label: 'B 端产品 · 小程序',
    summary: '基于商场运维访谈，将人工追问、登记和转发流程优化为AI信息补全与工单辅助流转闭环。',
    intro: '基于商场运维人员访谈，将分散的电话和即时消息报修方式，优化为 AI 辅助信息补全、分类与工单流转闭环。',
    tags: ['真实用户访谈', '3张流程图', '6个原型页面', 'Agent工作流', 'MVP指标'],
    coverUrl: '/images/repair-ai-cover.png',
    pdfUrl: '/files/repair-ai.pdf',
    demoUrl: '',
    sections: [
      { title: '项目概览', description: '产品服务于商场与园区的报事报修场景，连接报修人、客服和维修人员，目标是提高信息完整度、分派效率与处理透明度。', items: ['产品形态：用户端小程序与管理端工单工作台', 'AI能力：追问补全、结构化提取与辅助分类', '主要产出：调研分析、流程图、核心原型、Agent工作流与MVP指标'] },
      { title: '调研背景', description: '通过访谈商场运维相关人员，梳理电话、微信报修和人工登记的日常流程，重点关注信息缺失、转派判断与处理跟进问题。' },
      { title: '旧流程与核心问题', description: '旧流程依赖客服多轮追问并手工转录，信息在多角色之间反复传递。', items: ['报修描述缺少位置、设备与现场情况', '客服依赖经验判断工单类别和责任部门', '处理状态分散在聊天记录中，难以统一追踪'] },
      { title: 'AI产品方案', description: '用户通过自然语言和图片描述问题，AI根据缺失字段继续追问，将信息整理为结构化工单，并给出分类与派发建议，由人工确认后流转。' },
      { title: 'AI Agent工作流', description: '工作流包含意图识别、字段完整性判断、多轮追问、结构化提取、工单分类建议、人工确认与异常转人工，确保AI结果可控可追溯。' },
      { title: '用户端与管理端原型', description: '用户端覆盖问题描述、AI追问、信息确认和进度查询；管理端覆盖待确认工单、分类派发、处理记录和状态管理。' },
      { title: 'PRD与测试', description: 'PRD定义工单字段、状态机、角色权限、AI置信度与人工兜底规则；测试覆盖信息缺失、图片不可识别、分类冲突、重复报修和超时未处理等场景。' },
      { title: 'MVP验证指标', description: '首期重点验证信息补全和辅助分派是否真正降低人工成本。', items: ['一次提交后的工单信息完整率', '客服平均追问次数与登记耗时', 'AI分类建议采纳率', '错误分派率与异常转人工率'] },
      { title: '项目复盘', description: 'B端AI产品需要把人工确认和异常兜底设计为主流程的一部分。后续应通过小范围真实工单试运行，校准字段、分类规则和AI置信度阈值。' },
    ],
  },
]
