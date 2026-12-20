import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowRight02Icon,
  ArrowUp02Icon,
  ArrowUpRight01Icon,
  CopyIcon,
  EllipsisIcon,
  FileTextIcon,
  Folder01Icon,
  GitBranchIcon,
  HeadphonesIcon,
  LayoutGridIcon,
  Mail01Icon,
  MailOpenIcon,
  MenuIcon,
  MoonStarIcon,
  PencilIcon,
  RotateCcwIcon,
  Share08Icon,
  SlidersHorizontalIcon,
  Sun01Icon,
  UsersIcon,
  XIcon,
  ZapIcon,
} from '@hugeicons/core-free-icons'
import { createDateInputController } from '@ui-sdk/react/date-input'
import { Field, FieldLabel } from '@ui-sdk/react/field'

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter,
  GlassSlideToConfirm,
  GlassTabs,
  followGlass,
} from '@/components/liquid-glass'
import { SWEEP, pullPage, sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import {
  GlassCarousel,
  GlassCarouselControls,
  GlassCarouselIndicators,
  GlassCarouselItem,
  GlassCarouselPlay,
  GlassCarouselSlides,
} from '@/components/liquid-glass/glass-carousel'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToaster, createToaster } from '@/components/liquid-glass/glass-toast'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'

const cx = (...parts) => parts.filter(Boolean).join(' ')
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Restrained Apple ocean-silver wave palettes
export const GEMINI_WAVE = ['#0b2545', '#0071e3', '#7cc0ff', '#f2f7fd']
export const INK_WAVE = ['#b24e38', '#ff935d', '#ffdba6', '#fffaf0']
export const LIQUID_WAVE = ['#283882', '#6474f5', '#a5dbff', '#f2f9ff']

// Exact OKLCH cosine band turn from liquid-glass/src/site/theme.ts
const THEME_TURN = {
  look: 'band',
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}
const THEME_PALETTE = {
  dark: { a: [0.6845, 0.4668, 0.5485], b: [0.3523, 0.3275, 0.4449], c: [0.5, 0.5, 0.5], d: [0.8777, 0.2144, 0.525] },
  light: { a: [0.2145, 0.5587, 0.8347], b: [0.258, 0.2285, 0.173], c: [0.5, 0.5, 0.5], d: [0.3511, 0.9302, 0.6401] },
}

// ── Authentic CSQ666 Portfolio Data ────────────────────────────────────────
const PROJECTS = [
  {
    id: 'arm',
    index: '01',
    short: '六轴机械臂',
    title: '六轴机械臂运动规划教程',
    subtitle: 'ROS 2 · MoveIt 2 · C++',
    metricVal: 6,
    metricUnit: 'DOF',
    metricLabel: '关节运动链与夹爪协同',
    cover: 'assets/projects/arm.png',
    coverAlt: 'RViz 中的六轴机械臂、夹爪与运动规划轨迹',
    url: 'https://github.com/csq66666666/ros2-moveit2-arm-control-tutorial',
    clone: 'git clone https://github.com/csq66666666/ros2-moveit2-arm-control-tutorial.git',
    summary: '从 URDF 关节建模、碰撞包络配置到末端夹爪开合，在 RViz 与 FakeSystem 中完整走通 MoveIt 2 轨迹规划与执行闭环。',
    highlights: ['完整 URDF / SRDF 配置与自碰撞矩阵裁剪', 'RRTConnect 避障规划与时间最优速度平滑', '开箱即用的教学工程结构，适合零基础复现'],
  },
  {
    id: 'rl',
    index: '02',
    short: 'RL 不倒翁',
    title: '让不倒翁自己站起来',
    subtitle: 'MuJoCo · PPO · ESP32-S3',
    metricVal: 500,
    metricUnit: 'Hz',
    metricLabel: '板端实时策略控制闭环',
    cover: 'assets/projects/balance.svg',
    coverAlt: '不倒翁从侧卧、借力到恢复平衡的三个阶段示意',
    url: 'https://github.com/csq66666666/RL-STACFORCE',
    clone: 'git clone https://github.com/csq66666666/RL-STACFORCE.git',
    summary: '把本地强化学习策略训练、MuJoCo 物理仿真验证与 ESP32-S3 微控制器实机部署串成完整流水线，让倾倒的小机器人借力自主起立。',
    highlights: ['针对质量、摩擦与执行器延迟引入域随机化', '策略权重导出轻量浮点数组，无依赖运行于 MCU', '打通从仿真奖励设计到硬件闭环调试的全链路'],
  },
  {
    id: 'stm32',
    index: '03',
    short: 'STM32 工作台',
    title: '现代 STM32 嵌入式开发环境',
    subtitle: 'VS Code · CMake · OpenOCD',
    metricVal: 1000,
    metricUnit: 'Hz',
    metricLabel: '底层定时器与硬件中断',
    cover: 'assets/projects/stm.jpg',
    coverAlt: 'VS Code 开发 STM32 的工具链与断点调试总览',
    url: 'https://github.com/csq66666666/vscode-stm32',
    clone: 'git clone https://github.com/csq66666666/vscode-stm32.git',
    summary: '在 Windows 平台上用 VS Code 替代传统封闭 IDE，系统梳理 CubeMX 生成工程、ARM-GCC 交叉编译、CMake 构建与 OpenOCD 断点调试。',
    highlights: ['秒级增量编译与完整的 clangd 静态代码补全', '标准化 CMakeLists 模板，便于多人 Git 协作', '寄存器级在线观测与一键 SWD 固件烧录配置'],
  },
  {
    id: 'optics',
    index: '04',
    short: '光影工作流',
    title: 'ComfyUI 光影与胶片实验室',
    subtitle: 'ComfyUI · Krea 2 · LoRA',
    metricVal: 18,
    metricUnit: '组',
    metricLabel: '可复现光影节点配方',
    cover: 'assets/auroral/61.webp',
    coverAlt: '午后咖啡光影习作',
    url: 'https://github.com/csq66666666/comfyui-krea2-workflows',
    clone: 'git clone https://github.com/csq66666666/comfyui-krea2-workflows.git',
    summary: '将人像逆光、杂志封面排版与黄昏胶片颗粒的构图提示词整理为模块化节点工作流，并详细记录 LoRA 权重配比与低显存优化策略。',
    highlights: ['逆光散射、冷暖色温对比与自然胶片颗粒控制', '附带参数对照表与显存占用调优实测笔记', '可直接导入 ComfyUI 复现画廊中的同款色调'],
  },
]

const GALLERY_ITEMS = [
  {
    id: 'seaside',
    kind: 'photo',
    index: '01',
    title: '海边的光',
    caption: '日落前，海风把云层高光吹成了淡紫色。',
    src: 'auroral.png',
    href: 'media.html#photo-seaside',
    meta: 'Seaside · Dusk · Krea 2',
  },
  {
    id: 'coffee-light',
    kind: 'photo',
    index: '02',
    title: '午后的咖啡',
    caption: '斜阳穿过玻璃杯，在木桌上拉出温润的折射影。',
    src: 'assets/auroral/61.webp',
    href: 'media.html#shot-61',
    meta: 'Afternoon · Natural Light',
  },
  {
    id: 'fireworks',
    kind: 'photo',
    index: '03',
    title: '烟火一瞬',
    caption: '一簇火花，照亮了整条街的夏夜。',
    src: 'assets/auroral/58.webp',
    href: 'media.html#shot-58',
    meta: 'Night · 35mm Halation',
  },
  {
    id: 'matchpoint',
    kind: 'photo',
    index: '04',
    title: '赛点',
    caption: '球场安静下来，影子还停在边线。',
    src: 'assets/auroral/32.webp',
    href: 'media.html#shot-32',
    meta: 'Court · High Contrast',
  },
  {
    id: 'birds',
    kind: 'photo',
    index: '05',
    title: '飞鸟与影',
    caption: '飞鸟越过窗沿，留下斑驳的午后。',
    src: 'assets/auroral/26.webp',
    href: 'media.html#shot-26',
    meta: 'Window · Shadow Study',
  },
  {
    id: 'hills',
    kind: 'illustration',
    index: '06',
    title: '去山里吹风',
    caption: '山路拐了三个弯，太阳才从山背后冒出来。',
    src: 'hills.svg',
    href: 'hills.html',
    meta: 'Travel Poster · Vector',
  },
  {
    id: 'radio',
    kind: 'illustration',
    index: '07',
    title: '小猫电台',
    caption: '猫每天都在窗边坐一会儿，耳朵随着外面的声音转。',
    src: 'radio.svg',
    href: 'radio.html',
    meta: 'Character Study · Vector',
  },
  {
    id: 'coffee-brand',
    kind: 'illustration',
    index: '08',
    title: '慢半拍咖啡',
    caption: '给一间想象中的街角咖啡店画的招牌。',
    src: 'coffee.svg',
    href: 'coffee.html',
    meta: 'Brand Illustration · Vector',
  },
]

const NOTES = [
  {
    id: 'note-ai-titanium',
    href: 'note-ai-titanium.html',
    date: '2026.12.17',
    tag: 'AI 观察',
    readTime: '3 分钟',
    title: '今日 AI 大事：一个只给守夜人的模型',
    summary: 'Google 发布网络安全专用模型 Gemini Titanium，却只向严格审查的防御者开放。',
    image: 'assets/notes/ai-titanium-20261217.webp',
    paragraphs: [
      '今天挑一件 AI 大事记下来。Google DeepMind 在 12 月 16 日发布了 Gemini Titanium，这是它第一个专为网络安全而做的模型。名字里的 Titanium 是钛，强度高，又耐腐蚀，拿来命名一款主打防御的模型，倒也贴切。',
      '按 Google 的说法，这个模型专攻七件事：发现漏洞、验证漏洞能不能被利用、渗透测试、写修复补丁、逆向分析恶意软件、协助安全运营，还有给 AI 系统本身做红队测试。Chrome 安全团队借助它在 Chromium 代码库里发现了 140 个此前未知的漏洞；发布前 48 小时测试里，外部安全研究人员用它在关键系统中报告了 100 多个零日漏洞。',
      '有意思的是，这款模型不对公众开放，只通过 Fairwind Beacon 层级提供给经过严格审查的防御机构。AI 的能力边界正在被重新划分——以前大家比的是谁更聪明、谁答得更快，现在开始比谁能被信任、谁该被关在门里。',
    ],
  },
  {
    id: 'note-1',
    href: 'note-1.html',
    date: '2026.11',
    tag: '日常观察',
    readTime: '1 分钟',
    title: '画一条每天走的路',
    summary: '从家到面包店只要七分钟。我试着凭记忆画下这条路，才发现自己只记得起点和终点。',
    paragraphs: [
      '从家到面包店只要七分钟。我试着凭记忆画下这条路，才发现自己只记得起点和终点。',
      '第二天带上了本子。修车铺门前有一把蓝椅子，第三棵树比别的树歪，路口的电线刚好把天空分成三角形。回到家，面包已经凉了。',
    ],
  },
  {
    id: 'note-3',
    href: 'note-3.html',
    date: '2026.10',
    tag: '声音笔记',
    readTime: '1 分钟',
    title: '收集星期天的声音',
    summary: '早上八点，楼下卷帘门哗啦一响。下午画画的时候，我给这些声音各画了一个符号。',
    paragraphs: [
      '早上八点，楼下卷帘门哗啦一响。九点，水壶咕嘟咕嘟。十点半，猫把一支铅笔拨到地上。',
      '下午画画的时候，我给这些声音各画了一个符号。把它们连起来，竟然有点像一张乐谱。',
    ],
  },
  {
    id: 'note-2',
    href: 'note-2.html',
    date: '2026.09',
    tag: '创作习惯',
    readTime: '1 分钟',
    title: '速写簿的第一页',
    summary: '新本子的第一页总是很难下笔，纸那么干净，好像在等一幅特别好的画。',
    paragraphs: [
      '新本子的第一页总是很难下笔。纸那么干净，好像在等一幅特别好的画。',
      '后来我学会了先在第一页试笔。粗的细的，各画一排小圈。再给其中一个圈添上耳朵和胡子。好了，这本已经是猫的了。',
    ],
  },
]

const ABOUT_ITEMS = [
  {
    value: 'bio',
    q: '教育背景与当前方向',
    a: '我是陈世权（CSQ666），重庆邮电大学控制工程硕士，常驻重庆南岸。目前专注于机器人运动规划、强化学习 Sim2Real 迁移与嵌入式实时控制，同时保持视觉摄影与 AI 图像工作流的创作习惯。',
  },
  {
    value: 'robotics',
    q: '机器人与仿真工程实践',
    a: '习惯把复杂运动拆解到最小可验证闭环：用 ROS 2 与 MoveIt 2 解决串联机械臂的碰撞避免与轨迹平滑，用 MuJoCo 与 PPO 训练双舵机不倒翁自主起立，并将策略轻量化部署至 ESP32-S3。',
  },
  {
    value: 'embedded',
    q: '嵌入式开发工具链偏好',
    a: '推崇清晰、可版本化的现代工程流：在 Windows 上以 VS Code + CMake + Ninja + ARM-GCC + OpenOCD 替代传统重型 IDE，保持从固件构建到寄存器断点调试的顺手体验。',
  },
  {
    value: 'visual',
    q: '离开终端之后的创作',
    a: '在仿真窗口之外，我会用相机和 ComfyUI 观察同一束光在不同材质与时间里的变化。这份网站的两种平行视觉（手绘速写簿与极简玻璃画廊）也是这种跨界好奇心的延续。',
  },
]

// ── Frame Primitives (Strict liquid-glass architectural grid) ──────────────
const COLUMN = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]'

const RIVET_AT = {
  tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
  tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
  bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
  br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
}

function Rivets({ at = ['tl', 'tr'] }) {
  return at.map((k) => <i key={k} aria-hidden="true" className="rivet" style={RIVET_AT[k]} />)
}

function FrameSection({ children, id, className = '', inner = '' }) {
  return (
    <section id={id} className={cx('border-t border-rail', className)}>
      <div className={cx(COLUMN, inner)}>
        <Rivets />
        {children}
      </div>
    </section>
  )
}

function GitHubMark({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

// ── Real Ambient Sound Bridge (connects to site's actual sounds.js engine) ──
function useDeskAudio() {
  const readState = () => {
    const panel = document.querySelector('#desk-panel')
    const btns = panel ? Array.from(panel.querySelectorAll('[data-sound]')) : []
    const range = panel?.querySelector('input[type="range"]')
    return {
      available: btns.length > 0,
      channels: btns.map((b) => ({
        id: b.dataset.sound,
        label: b.textContent.trim(),
        active: b.getAttribute('aria-pressed') === 'true',
      })),
      volume: range ? Number(range.value) : 45,
    }
  }

  const [audio, setAudio] = useState(readState)

  useEffect(() => {
    const panel = document.querySelector('#desk-panel')
    if (!panel) return
    const sync = () => setAudio(readState())
    const obs = new MutationObserver(sync)
    obs.observe(panel, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] })
    const range = panel.querySelector('input[type="range"]')
    range?.addEventListener('input', sync)
    sync()
    return () => {
      obs.disconnect()
      range?.removeEventListener('input', sync)
    }
  }, [])

  const toggleChannel = useCallback((id) => {
    const btn = document.querySelector(`#desk-panel [data-sound="${id}"]`)
    if (btn) btn.click()
  }, [])

  const setVolume = useCallback((val) => {
    const range = document.querySelector('#desk-panel input[type="range"]')
    if (range) {
      range.value = String(val)
      range.dispatchEvent(new Event('input', { bubbles: true }))
    }
    setAudio((prev) => ({ ...prev, volume: val }))
  }, [])

  return { audio, toggleChannel, setVolume }
}

// ── Minimalist Sticky Header (Transparent over 100svh Wallpaper, Frosted on Scroll) ──
function HeaderDock({ onJump, overHero }) {
  const [hl, setHl] = useState(null)
  const [inside, setInside] = useState(false)
  const shownRef = useRef(false)
  const shown = !!hl && inside
  shownRef.current = shown

  const moveTo = useCallback((el) => {
    if (el) setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shownRef.current })
  }, [])

  const items = [
    { id: 'g-top', label: '首页' },
    { id: 'g-works', label: '作品' },
    { id: 'g-lookbook', label: '画廊' },
    { id: 'g-notes', label: '随笔' },
    { id: 'g-contact', label: '联系' },
  ]

  return (
    <nav
      aria-label="主导航"
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
      onFocus={() => setInside(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setInside(false)
      }}
      className={cx(
        'relative flex items-center rounded-full border p-1 backdrop-blur-xl transition-colors duration-300',
        overHero
          ? 'border-white/25 bg-black/22 shadow-[0_4px_20px_rgba(0,0,0,0.18)]'
          : 'border-border bg-surface/75 shadow-[0_1px_2px_rgba(0,0,0,0.03)]',
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          'pointer-events-none absolute inset-y-1 left-0 rounded-full',
          overHero ? 'bg-white/20' : 'bg-muted shadow-[inset_0_0_0_1px_var(--border)]',
          hl?.instant ? 'transition-opacity duration-150' : 'transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-(--ease-drawer)',
        )}
        style={{ translate: `${hl?.x ?? 0}px 0`, width: hl?.w ?? 0, opacity: shown ? 1 : 0 }}
      />
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onPointerEnter={(e) => e.pointerType === 'mouse' && moveTo(e.currentTarget)}
          onFocus={(e) => moveTo(e.currentTarget)}
          onClick={() => onJump(item.id)}
          className={cx(
            'relative z-10 inline-flex h-8 items-center rounded-full px-4 text-ui font-medium transition-colors duration-150',
            overHero ? 'text-white/85 hover:text-white' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {item.label}
        </button>
      ))}
    </nav>
  )
}

function SiteHeader({ theme, onToggleTheme, onJump, onExitSkin }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > Math.max(120, window.innerHeight * 0.72))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const overHero = !scrolled

  return (
    <header className={cx('fixed top-0 right-0 left-0 z-40 w-full transition-colors duration-300', overHero ? 'border-b border-transparent' : 'border-b border-rail')}>
      <div
        aria-hidden="true"
        className={cx(
          'absolute inset-0 -z-10 transition-all duration-300',
          overHero ? 'bg-gradient-to-b from-black/40 to-transparent' : 'bg-background/84 backdrop-blur-xl backdrop-saturate-150',
        )}
      />
      <div className={cx(overHero ? 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] sm:w-[calc(100%-3rem)]' : COLUMN, 'flex h-16 items-center gap-2 px-3 sm:gap-4 sm:px-6')}>
        {!overHero && <Rivets at={['bl', 'br']} />}

        {/* Clean Wordmark */}
        <button
          type="button"
          onClick={() => onJump('g-top')}
          className={cx('press flex shrink-0 items-baseline gap-2 transition-colors duration-300', overHero ? 'text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.35)]' : 'text-foreground')}
        >
          <span className="font-display text-[20px] font-semibold tracking-[-0.04em]">
            CSQ666<span className={overHero ? 'text-sky-300' : 'text-brand'}>.</span>
          </span>
          <span className={cx('hidden font-mono text-micro sm:inline', overHero ? 'text-white/75' : 'text-faint')}>Chongqing</span>
        </button>

        {/* Center Sliding Capsule Dock */}
        <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
          <HeaderDock onJump={onJump} overHero={overHero} />
        </div>

        {/* Right Utility Bar */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="切换网站风格"
            className={cx(
              'flex shrink-0 items-center rounded-full border p-0.5 text-caption whitespace-nowrap backdrop-blur-xl transition-colors duration-300',
              overHero ? 'border-white/25 bg-black/25' : 'border-border bg-surface/80',
            )}
          >
            <button
              type="button"
              onClick={(e) => onExitSkin('ink', e.currentTarget)}
              className={cx(
                'press shrink-0 rounded-full px-2.5 py-1 font-medium',
                overHero ? 'text-white/80 hover:bg-white/15 hover:text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              title="切换至手绘速写簿"
            >
              手绘
            </button>
            <button
              type="button"
              onClick={(e) => onExitSkin('liquid', e.currentTarget)}
              className={cx(
                'press hidden shrink-0 rounded-full px-2.5 py-1 font-medium sm:inline-flex',
                overHero ? 'text-white/80 hover:bg-white/15 hover:text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              title="切换至光影展厅"
            >
              光影
            </button>
            <span
              className={cx(
                'inline-flex shrink-0 items-center rounded-full px-2.5 py-1 font-medium',
                overHero ? 'bg-white text-neutral-950' : 'bg-foreground text-background',
              )}
            >
              Gemini
            </span>
          </div>

          <a
            href="https://github.com/csq66666666"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={cx(
              'press hidden size-9 shrink-0 items-center justify-center rounded-full sm:inline-flex',
              overHero ? 'text-white/85 hover:bg-white/15 hover:text-white' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <GitHubMark />
          </a>

          <button
            type="button"
            onClick={(e) => onToggleTheme(e.currentTarget)}
            aria-label={theme === 'dark' ? '切换浅色画廊' : '切换深色画廊'}
            title="切换明暗主题"
            className={cx(
              'press inline-flex size-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-xl sm:size-9',
              overHero ? 'border-white/25 bg-black/25 text-white hover:bg-white/20' : 'border-border bg-surface/80 text-foreground hover:bg-muted',
            )}
          >
            {theme === 'dark' ? <HugeiconsIcon icon={MoonStarIcon} className="size-4" /> : <HugeiconsIcon icon={Sun01Icon} className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            className={cx(
              'press inline-flex size-8 shrink-0 items-center justify-center rounded-full border backdrop-blur-xl md:hidden sm:size-9',
              overHero ? 'border-white/25 bg-black/25 text-white' : 'border-border bg-surface/80 text-foreground',
            )}
          >
            <HugeiconsIcon icon={mobileOpen ? XIcon : MenuIcon} className="size-4" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rail bg-background/95 backdrop-blur-xl md:hidden">
          <div className={cx(COLUMN, 'flex flex-col gap-2 px-4 py-4')}>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                ['g-works', '精选工程'],
                ['g-lookbook', '光影画廊'],
                ['g-notes', '随笔与关于'],
                ['g-contact', '联络与预约'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onJump(id)
                  }}
                  className="press flex h-10 items-center justify-between rounded-xl border border-border bg-surface px-3 text-ui font-medium text-foreground"
                >
                  <span>{label}</span>
                  <HugeiconsIcon icon={ArrowRight02Icon} className="size-3.5 text-muted-foreground" />
                </button>
              ))}
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-border pt-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileOpen(false)
                    onExitSkin('ink', e.currentTarget)
                  }}
                  className="press rounded-full border border-border px-3 py-1 text-caption"
                >
                  切回手绘风
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    setMobileOpen(false)
                    onExitSkin('liquid', e.currentTarget)
                  }}
                  className="press rounded-full border border-border px-3 py-1 text-caption"
                >
                  原光影展厅
                </button>
              </div>
              <a
                href="https://github.com/csq66666666"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-caption text-muted-foreground"
              >
                <GitHubMark /> GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

// ── Root Editorial Gallery Application ─────────────────────────────────────
function GeminiSite({ onRequestSkinChange }) {
  const [theme, setThemeState] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
  )
  const [heroWallId, setHeroWallId] = useState('seaside')
  const [activeProjectId, setActiveProjectId] = useState('arm')
  const [cloneReset, setCloneReset] = useState(0)

  // Real Lookbook & Darkroom states
  const [showPhoto, setShowPhoto] = useState(true)
  const [showVector, setShowVector] = useState(true)
  const [intervalSec, setIntervalSec] = useState('5')
  const [brightness, setBrightness] = useState(100)
  const [saturation, setSaturation] = useState(104)
  const [showCaptions, setShowCaptions] = useState(true)
  const [autoLoop, setAutoLoop] = useState(false)

  // Real Desk Ambient Audio bridge
  const { audio, toggleChannel, setVolume } = useDeskAudio()

  // Reader & Lightbox Dialogs
  const [readingNote, setReadingNote] = useState(null)
  const [previewArt, setPreviewArt] = useState(null)

  // Contact Studio states
  const [topic, setTopic] = useState('robotics')
  const [sender, setSender] = useState('')
  const [missing, setMissing] = useState(false)
  const [mismatch, setMismatch] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [mailSubject, setMailSubject] = useState('技术交流 / 合作意向')
  const [includeLinks, setIncludeLinks] = useState(true)
  const submitSlot = useRef(null)
  const room = missing || mismatch

  useLayoutEffect(() => {
    if (submitSlot.current) followGlass(submitSlot.current)
  }, [room])

  const dateLabelId = useId()
  const [dateCtrl] = useState(createDateInputController)
  const [scheduledIso, setScheduledIso] = useState(null)

  const [toast] = useState(() => createToaster())
  useEffect(() => () => void toast.dismiss(), [toast])

  const notify = useCallback(
    (title, description) => {
      toast(title, { description, action: { label: '好' } })
    },
    [toast],
  )

  const copyText = useCallback(
    async (text, title) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {}
      notify(title, text)
    },
    [notify],
  )

  // Hero Slide-to-Confirm with physical pullPage lean -> smooth sweep scroll to Works
  const heroSlideRef = useRef(null)
  useEffect(() => {
    const pill = heroSlideRef.current?.querySelector('[role="slider"]')
    if (pill) return pullPage(pill, 'center')
  }, [])

  const applyThemeImmediate = useCallback((next) => {
    document.documentElement.setAttribute('data-theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    document.documentElement.style.colorScheme = next
    document.body.classList.toggle('night', next === 'dark')
    try {
      localStorage.setItem('csq-gemini-theme', next)
    } catch {}
    flushSync(() => setThemeState(next))
  }, [])

  const handleToggleTheme = useCallback(
    (controlEl) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const anchor = controlEl || document.querySelector('#gemini-root header button')
      if (anchor) {
        const { at, keep, above } = sweepFrom(anchor, 'center')
        const played = sweepPage({
          at,
          keep,
          above,
          from: 'top',
          colors: null,
          tune: { ...THEME_TURN, palette: THEME_PALETTE[next] },
          work: Promise.resolve(),
          change: () => applyThemeImmediate(next),
        })
        if (played) return
      }
      applyThemeImmediate(next)
    },
    [theme, applyThemeImmediate],
  )

  const handleJump = useCallback((id) => {
    if (id === 'g-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleHeroExplore = async () => {
    const pill = heroSlideRef.current?.querySelector('[role="slider"]')
    const go = () => {
      document.getElementById('g-works')?.scrollIntoView({ behavior: 'instant' })
    }
    if (pill) {
      const work = wait(SWEEP.gather)
      if (
        sweepPage({
          ...sweepFrom(pill, 'center'),
          under: null,
          colors: GEMINI_WAVE,
          tune: { edge: 26, tones: 0.14, linger: 0.25, sink: 1, beat: 320 },
          work,
          change: go,
        })
      ) {
        return work
      }
    }
    await wait(300)
    document.getElementById('g-works')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Real Global Search layers
  const searchLayers = useMemo(
    () => [
      {
        value: 'works',
        label: '作品',
        icon: <HugeiconsIcon icon={LayoutGridIcon} />,
        items: PROJECTS.map((p) => ({
          value: `work:${p.id}`,
          label: p.title,
          description: p.subtitle,
          keywords: [p.short, 'ros2', 'moveit', 'mujoco', 'stm32', 'comfyui'],
        })),
      },
      {
        value: 'notes',
        label: '随笔',
        icon: <HugeiconsIcon icon={Folder01Icon} />,
        search: (query, signal) =>
          new Promise((resolve) => {
            const q = query.trim().toLowerCase()
            const id = setTimeout(() => {
              resolve(
                NOTES.filter(
                  (n) => !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q) || n.tag.toLowerCase().includes(q),
                ).map((n) => ({
                  value: `note:${n.id}`,
                  label: n.title,
                  description: `${n.tag} · ${n.date}`,
                })),
              )
            }, 180)
            signal.addEventListener('abort', () => clearTimeout(id))
          }),
      },
      {
        value: 'gallery',
        label: '影像',
        icon: <HugeiconsIcon icon={UsersIcon} />,
        items: GALLERY_ITEMS.map((g) => ({
          value: `art:${g.id}`,
          label: g.title,
          description: g.caption,
          keywords: [g.kind, g.meta.toLowerCase()],
        })),
      },
      {
        value: 'quick',
        label: '快捷',
        icon: <HugeiconsIcon icon={ZapIcon} />,
        items: [
          { value: 'act:theme', label: theme === 'dark' ? '切换为浅色画廊' : '切换为深色画廊', description: '全屏主题过渡', keywords: ['theme', 'dark', 'light', '夜间'] },
          { value: 'act:email', label: '复制联系邮箱', description: 'csq666@muse.ai', keywords: ['mail', 'contact', '邮箱'] },
          { value: 'act:github', label: '访问 GitHub 主页', description: '@csq66666666', keywords: ['github', 'code'] },
          { value: 'act:ink', label: '切回手绘速写簿', description: '保留全部手绘插画与交互', keywords: ['ink', '手绘'] },
        ],
      },
    ],
    [theme],
  )

  const handleSearchPick = (item) => {
    const val = String(item.value || '')
    if (val.startsWith('work:')) {
      setActiveProjectId(val.slice(5))
      setCloneReset((n) => n + 1)
      handleJump('g-works')
      return
    }
    if (val.startsWith('note:')) {
      const n = NOTES.find((x) => x.id === val.slice(5))
      if (n) setReadingNote(n)
      return
    }
    if (val.startsWith('art:')) {
      const a = GALLERY_ITEMS.find((x) => x.id === val.slice(4))
      if (a) setPreviewArt(a)
      return
    }
    if (val === 'act:theme') return handleToggleTheme()
    if (val === 'act:email') return copyText('csq666@muse.ai', '已复制邮箱')
    if (val === 'act:github') return window.open('https://github.com/csq66666666', '_blank', 'noopener')
    if (val === 'act:ink') return onRequestSkinChange('ink')
  }

  const project = PROJECTS.find((p) => p.id === activeProjectId) || PROJECTS[0]
  const heroWallpapers = useMemo(() => GALLERY_ITEMS.filter((g) => g.kind === 'photo'), [])
  const activeWall = heroWallpapers.find((w) => w.id === heroWallId) || heroWallpapers[0]

  const filteredGallery = useMemo(() => {
    const list = GALLERY_ITEMS.filter((g) => (g.kind === 'photo' ? showPhoto : showVector))
    return list.length ? list : GALLERY_ITEMS
  }, [showPhoto, showVector])

  const gradingStyle = { filter: `brightness(${brightness}%) saturate(${saturation}%)` }
  const isLocalFile = typeof location !== 'undefined' && location.protocol === 'file:'

  const pad = (n) => String(n).padStart(2, '0')
  const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
  const futureAt = (days, hour = 9) => {
    const d = new Date()
    d.setDate(d.getDate() + days)
    d.setHours(hour, 0, 0, 0)
    return toIso(d)
  }
  const nextMondayOffset = () => (8 - new Date().getDay()) % 7 || 7

  const topicOptions = [
    { value: 'robotics', label: '机器人运动规划与 ROS 2 交流' },
    { value: 'rl', label: '强化学习与 Sim2Real 部署探讨' },
    { value: 'embedded', label: 'STM32 与现代嵌入式工程' },
    { value: 'visual', label: '摄影、插画与生成式工作流' },
    { value: 'hello', label: '只是路过打个招呼' },
  ]

  const whenText = scheduledIso
    ? new Date(scheduledIso).toLocaleString('zh-CN', {
        month: 'long',
        day: 'numeric',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '未指定具体时段'

  return (
    <div id="g-top" className="min-h-svh bg-background text-foreground">
      <SiteHeader
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onJump={handleJump}
        onExitSkin={onRequestSkinChange}
      />

      <main>
        {/* ── 1. Full-Bleed 100svh Immersive Wallpaper Hero ── */}
        <section className="gemini-hero relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-neutral-950 text-white">
          {/* Edge-to-edge crossfading high-res wallpapers */}
          {heroWallpapers.map((wall) => (
            <img
              key={wall.id}
              src={wall.src}
              alt={wall.title}
              style={gradingStyle}
              className={cx(
                'pointer-events-none absolute inset-0 size-full object-cover transition-all duration-700 ease-out',
                wall.id === 'seaside' ? 'object-[50%_26%]' : 'object-center',
                wall.id === activeWall.id ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0',
              )}
            />
          ))}

          {/* Refined editorial gradient scrims — keeps photo crisp while ensuring effortless contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,10,16,0.36)_0%,rgba(8,10,16,0.06)_36%,rgba(8,10,16,0.18)_62%,rgba(8,10,16,0.72)_100%),linear-gradient(90deg,rgba(8,10,16,0.52)_0%,transparent_58%)]"
          />

          {/* Floating Editorial Content & Real WebGL2 Glass Controls over Live Wallpaper */}
          <div className="relative z-10 mx-auto flex h-full w-[calc(100%-2rem)] max-w-[1320px] flex-col justify-end px-2 pt-24 pb-8 sm:w-[calc(100%-3rem)] sm:px-6 sm:pb-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              {/* Left: Editorial Title + Slide-to-Confirm refracting real wallpaper */}
              <div className="max-w-xl">
                <div className="gemini-place editorial-enter mb-4 flex items-center gap-3" style={{ '--d': '0.1s' }}>
                  <span className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/35 py-1 text-xs text-white backdrop-blur-xl">
                    <i aria-hidden="true" className="size-1.5 rounded-full bg-sky-300"/>重庆
                  </span>
                  <span className="font-mono text-caption tracking-wider text-white/80 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
                    {activeWall.index} / {activeWall.title}
                  </span>
                </div>

                <h1
                  className="editorial-enter font-display text-[38px] leading-[1.06] font-semibold tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)] sm:text-[clamp(46px,5.2vw,72px)]"
                  style={{ '--d': '0.2s' }}
                >
                  让机器动起来，
                  <br />
                  也把光留下来。
                </h1>

                <p
                  className="editorial-enter mt-4 max-w-[42ch] text-lead leading-relaxed text-white/88 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
                  style={{ '--d': '0.32s', '--rise': '12px' }}
                >
                  我是陈世权，在重庆做机器人运动控制与强化学习，也用图像记录光影。
                </p>

                <div ref={heroSlideRef} className="editorial-enter mt-7 flex w-full max-w-sm" style={{ '--d': '0.44s', '--rise': '10px' }}>
                  <div data-sweep-keep="" className="-mx-12 -mt-6 -mb-16 box-content w-full rounded-[72px] px-12 pt-6 pb-16">
                    <GlassSlideToConfirm
                      size="lg"
                      fill={false}
                      pendingLabel="正在展开"
                      successLabel="进入作品"
                      onConfirm={handleHeroExplore}
                    >
                      右滑进入作品集
                    </GlassSlideToConfirm>
                  </div>
                </div>
              </div>

              {/* Right: Live Wallpaper Switcher GlassTabs + Caption GlassCard */}
              <div className="wall-picker editorial-enter flex flex-col items-start gap-3 lg:items-end" style={{ '--d': '0.52s', '--rise': '12px' }}>
                <GlassCard className="hidden max-w-xs p-4 text-white sm:block">
                  <p className="font-mono text-micro tracking-wider text-white/75 uppercase">{activeWall.meta}</p>
                  <p className="mt-1 text-body-sm leading-relaxed text-white/95">{activeWall.caption}</p>
                </GlassCard>

                <div className="flex max-w-full flex-wrap items-center gap-2.5">
                  <div className="max-w-full overflow-x-auto pb-0.5">
                    <GlassTabs
                      aria-label="切换全屏壁纸"
                      value={heroWallId}
                      onValueChange={setHeroWallId}
                      options={heroWallpapers.map((w) => ({
                        value: w.id,
                        label: w.title.slice(0, 2),
                      }))}
                    />
                  </div>
                  <GlassButton size="md" onClick={() => setPreviewArt(activeWall)}>
                    原图 ↗
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Quiet Full-Site Search (GlassSearch) ── */}
        <FrameSection inner="px-5 py-16 sm:px-10 sm:py-22">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="font-mono text-caption tracking-wider text-faint uppercase">INDEX</p>
            <h2 className="mt-2 font-display text-[26px] leading-tight font-semibold tracking-[-0.02em] text-foreground sm:text-[34px]">
              全站检索
            </h2>
            <p className="mt-2 text-body-sm text-muted-foreground">
              直接搜开源项目、随笔文章、光影作品，或执行快捷操作。
            </p>
            <div className="mt-8 w-full max-w-md">
              <GlassSearch
                label="搜索全站内容"
                placeholder="搜机械臂、不倒翁、Gemini、海边…"
                layers={searchLayers}
                limit={4}
                className="w-full"
                onAction={handleSearchPick}
              />
            </div>
          </div>
        </FrameSection>

        {/* ── 3. Selected Engineering Works (Editorial Monograph + Real Actions) ── */}
        <FrameSection id="g-works" className="scroll-mt-16" inner="px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-caption tracking-wider text-faint uppercase">01 / SELECTED WORKS</p>
              <h2 className="mt-2 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-[42px]">
                开源工程与研究
              </h2>
            </div>

            <div className="overflow-x-auto pb-1">
              <GlassTabs
                aria-label="选择开源项目"
                value={activeProjectId}
                onValueChange={(v) => {
                  setActiveProjectId(v)
                  setCloneReset((n) => n + 1)
                }}
                options={PROJECTS.map((p) => ({ value: p.id, label: `${p.index} ${p.short}` }))}
              />
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            {/* Real Project Visual Frame with Floating GlassCard Metric */}
            <div className="relative overflow-hidden rounded-[26px] border border-border bg-stage">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  className={cx(
                    'size-full transition-opacity duration-300',
                    project.cover.endsWith('.svg') ? 'bg-surface object-contain p-8' : 'object-cover',
                  )}
                />
                <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                  <GlassCard className="px-4 py-3 text-foreground">
                    <p className="font-mono text-micro text-muted-foreground">{project.subtitle}</p>
                    <p className="mt-1 flex items-baseline gap-1 font-display text-[28px] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                      <GlassCounter value={project.metricVal} />
                      <span className="font-mono text-caption font-medium text-brand">{project.metricUnit}</span>
                    </p>
                    <p className="mt-1 text-micro text-muted-foreground">{project.metricLabel}</p>
                  </GlassCard>
                </div>
              </div>
            </div>

            {/* Clean Monograph Description & Real Utility Actions */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="font-mono text-caption text-brand">{project.index} / REPOSITORY</span>
                <h3 className="mt-2 font-display text-[26px] leading-snug font-semibold tracking-[-0.02em] text-foreground sm:text-[32px]">
                  {project.title}
                </h3>
                <p className="mt-3 text-body leading-relaxed text-muted-foreground">{project.summary}</p>
              </div>

              <ul className="flex flex-col gap-2.5 border-y border-border py-5 text-body-sm text-foreground/90">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Real Useful Actions: Droplet-Merge Copy Clone + Shared Toolbar */}
              <div className="flex flex-wrap items-center gap-3">
                <GlassActionButton
                  resetKey={cloneReset}
                  size="lg"
                  material="tinted"
                  className="bg-[#0071e3] text-white"
                  pendingLabel="正在复制"
                  successLabel="已复制命令"
                  onAction={async () => {
                    await wait(420)
                    await copyText(project.clone, '已复制 git clone 命令')
                  }}
                >
                  复制克隆命令
                </GlassActionButton>

                <GlassButtonGroup aria-label="项目操作">
                  <GlassButtonGroup>
                    <GlassButtonGroupItem onClick={() => window.open(project.url, '_blank', 'noopener')}>
                      <HugeiconsIcon icon={GitBranchIcon} />
                      <span>GitHub</span>
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem
                      onClick={() =>
                        setPreviewArt({
                          title: project.title,
                          meta: project.subtitle,
                          src: project.cover,
                          caption: project.summary,
                          href: project.url,
                        })
                      }
                    >
                      <span>查看大图</span>
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                  <GlassDropdownMenu over="center">
                    <GlassButtonGroup>
                      <GlassDropdownMenuTrigger asChild>
                        <GlassButtonGroupItem aria-label="更多操作" className="px-2.5">
                          <HugeiconsIcon icon={EllipsisIcon} />
                        </GlassButtonGroupItem>
                      </GlassDropdownMenuTrigger>
                    </GlassButtonGroup>
                    <GlassDropdownMenuContent>
                      <GlassDropdownMenuItem onClick={() => copyText(project.url, '已复制仓库地址')}>
                        <HugeiconsIcon icon={CopyIcon} />
                        复制 GitHub 链接
                      </GlassDropdownMenuItem>
                      <GlassDropdownMenuItem onClick={() => setReadingNote(NOTES[0])}>
                        <HugeiconsIcon icon={FileTextIcon} />
                        阅读近期随笔
                      </GlassDropdownMenuItem>
                      <GlassDropdownMenuSeparator />
                      <GlassDropdownMenuItem onClick={() => copyText('csq666@muse.ai', '已复制邮箱')}>
                        <HugeiconsIcon icon={Share08Icon} />
                        联系作者讨论
                      </GlassDropdownMenuItem>
                    </GlassDropdownMenuContent>
                  </GlassDropdownMenu>
                </GlassButtonGroup>
              </div>
            </div>
          </div>
        </FrameSection>

        {/* ── 4. Lookbook Gallery + Real Darkroom & Ambient Desk Audio ── */}
        <FrameSection id="g-lookbook" className="scroll-mt-16" inner="px-5 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-caption tracking-wider text-faint uppercase">02 / LOOKBOOK & STUDIO</p>
              <h2 className="mt-2 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-[42px]">
                光影画廊与插画
              </h2>
              <p className="mt-2 max-w-[48ch] text-body-sm text-muted-foreground">
                横向拖动浏览摄影习作与矢量海报，点开右侧工具可实时调节画面明暗，或打开书桌环境音边听边看。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Real Filter & Slideshow Menu */}
              <GlassMenu>
                <GlassMenuTrigger>
                  <HugeiconsIcon icon={SlidersHorizontalIcon} />
                  筛选与放映
                </GlassMenuTrigger>
                <GlassMenuContent align="end" className="min-w-52">
                  <GlassMenuGroup>
                    <GlassMenuLabel>作品分类</GlassMenuLabel>
                    <GlassMenuCheckboxItem value="photo" checked={showPhoto} onCheckedChange={setShowPhoto}>
                      光影摄影
                    </GlassMenuCheckboxItem>
                    <GlassMenuCheckboxItem value="vector" checked={showVector} onCheckedChange={setShowVector}>
                      矢量插画
                    </GlassMenuCheckboxItem>
                  </GlassMenuGroup>
                  <GlassMenuSeparator />
                  <GlassMenuGroup>
                    <GlassMenuLabel>轮播间隔</GlassMenuLabel>
                    <GlassMenuRadioGroup value={intervalSec} onValueChange={setIntervalSec}>
                      <GlassMenuRadioItem value="3">3 秒</GlassMenuRadioItem>
                      <GlassMenuRadioItem value="5">5 秒</GlassMenuRadioItem>
                      <GlassMenuRadioItem value="8">8 秒</GlassMenuRadioItem>
                    </GlassMenuRadioGroup>
                  </GlassMenuGroup>
                  <GlassMenuSeparator />
                  <GlassMenuItem
                    onClick={() => {
                      setShowPhoto(true)
                      setShowVector(true)
                      setBrightness(100)
                      setSaturation(104)
                      notify('画廊已复位', '恢复全部作品与默认显影参数。')
                    }}
                  >
                    恢复默认视图
                  </GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>

              {/* Real Ambient Audio & Darkroom Quick Popover */}
              <GlassPopover>
                <GlassPopoverTrigger>
                  <HugeiconsIcon icon={HeadphonesIcon} />
                  暗房与环境音
                </GlassPopoverTrigger>
                <GlassPopoverContent className="w-80">
                  <GlassPopoverTitle>画廊显影与书桌声景</GlassPopoverTitle>
                  <GlassPopoverDescription>以下滑块与开关实时作用于当前画廊照片和本地环境白噪音。</GlassPopoverDescription>
                  <div className="mt-2 flex flex-col gap-4">
                    <RangeSlider label="画面亮度" value={brightness} onChange={setBrightness} min={65} max={135} startIcon="moon" endIcon="sun" />
                    <RangeSlider label="色彩饱和" value={saturation} onChange={setSaturation} min={0} max={165} />

                    {audio.available && (
                      <div className="flex flex-col gap-3 border-t border-border pt-3">
                        {audio.channels.map((ch) => (
                          <Switch
                            key={ch.id}
                            label={ch.label}
                            checked={ch.active}
                            onChange={() => toggleChannel(ch.id)}
                          />
                        ))}
                        <RangeSlider label="环境音量" value={audio.volume} onChange={setVolume} min={0} max={100} />
                      </div>
                    )}

                    <div className="flex flex-col gap-2.5 border-t border-border pt-3">
                      <Checkbox label="显示作品注释与参数" checked={showCaptions} onChange={setShowCaptions} />
                      <Checkbox label="开启画廊自动巡展" shape="circle" checked={autoLoop} onChange={setAutoLoop} />
                    </div>

                    <GlassPopoverClose
                      className="mt-1 justify-center"
                      onClick={() => {
                        setBrightness(100)
                        setSaturation(104)
                      }}
                    >
                      <HugeiconsIcon icon={RotateCcwIcon} className="size-3.5" />
                      复原显影参数
                    </GlassPopoverClose>
                  </div>
                </GlassPopoverContent>
              </GlassPopover>
            </div>
          </div>

          {/* Full-Bleed Fashion Lookbook Carousel */}
          <div className="mt-10 overflow-hidden rounded-[28px] bg-stage py-9 sm:py-12">
            <div data-bleed className="flex w-full items-center justify-center">
              <GlassCarousel
                key={`${showPhoto}-${showVector}-${intervalSec}-${autoLoop}`}
                aria-label="CSQ666 光影画廊"
                interval={Number(intervalSec) * 1000}
                defaultPage={1}
                slideSize="min(76cqw, 360px)"
              >
                <GlassCarouselSlides bend={!isLocalFile} fade={isLocalFile}>
                  {filteredGallery.map((art) => (
                    <GlassCarouselItem key={art.id}>
                      <article className="grid gap-3">
                        <button
                          type="button"
                          onClick={() => setPreviewArt(art)}
                          className="group relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-border bg-surface text-left"
                        >
                          <img
                            src={art.src}
                            alt={art.title}
                            draggable="false"
                            style={gradingStyle}
                            className={cx(
                              'size-full transition-[transform,filter] duration-500 group-hover:scale-[1.03]',
                              art.kind === 'illustration' ? 'object-contain p-5' : 'object-cover',
                            )}
                          />
                        </button>
                        {showCaptions && (
                          <div className="flex items-start justify-between gap-3 px-1">
                            <div className="min-w-0">
                              <p className="font-mono text-micro text-faint">{art.index} · {art.meta}</p>
                              <h3 className="mt-0.5 truncate text-[16px] font-semibold tracking-tight text-foreground">{art.title}</h3>
                              <p className="mt-0.5 truncate text-caption text-muted-foreground">{art.caption}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setPreviewArt(art)}
                              aria-label={`放大查看 ${art.title}`}
                              className="press mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] text-foreground hover:bg-foreground/[0.12]"
                            >
                              <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-4" />
                            </button>
                          </div>
                        )}
                      </article>
                    </GlassCarouselItem>
                  ))}
                </GlassCarouselSlides>
                <GlassCarouselControls className="mt-3 justify-center">
                  <GlassCarouselPlay />
                  <GlassCarouselIndicators />
                </GlassCarouselControls>
              </GlassCarousel>
            </div>
          </div>
        </FrameSection>

        {/* ── 5. Reading Room & About Accordion ── */}
        <FrameSection id="g-notes" className="scroll-mt-16" inner="px-5 py-20 sm:px-10 sm:py-28">
          <div className="grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-start">
            {/* Editorial Essay List */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-caption tracking-wider text-faint uppercase">03 / JOURNAL</p>
                <h2 className="mt-2 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-[40px]">
                  随笔与观察
                </h2>
              </div>

              <div className="flex flex-col divide-y divide-border border-y border-border">
                {NOTES.map((n, idx) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setReadingNote(n)}
                    className="group flex flex-col gap-2 py-5 text-left transition-colors hover:bg-muted/35 sm:px-3"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-micro text-faint">
                      <span>0{idx + 1} · {n.tag}</span>
                      <span>{n.date} · {n.readTime}</span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-[18px] font-semibold tracking-tight text-foreground group-hover:text-brand transition-colors">
                        {n.title}
                      </h3>
                      <HugeiconsIcon
                        icon={ArrowUpRight01Icon}
                        className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      />
                    </div>
                    <p className="text-body-sm leading-relaxed text-muted-foreground">{n.summary}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Clean About Accordion */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="font-mono text-caption tracking-wider text-faint uppercase">04 / PROFILE</p>
                <h2 className="mt-2 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-[40px]">
                  关于我
                </h2>
              </div>

              <div className="flex items-center justify-center rounded-[26px] bg-stage p-5 sm:p-8">
                <GlassAccordion variant="tiles" defaultValue={['bio']} className="w-full">
                  {ABOUT_ITEMS.map((item) => (
                    <GlassAccordionItem key={item.value} value={item.value}>
                      <GlassAccordionTrigger>{item.q}</GlassAccordionTrigger>
                      <GlassAccordionContent>{item.a}</GlassAccordionContent>
                    </GlassAccordionItem>
                  ))}
                </GlassAccordion>
              </div>
            </div>
          </div>
        </FrameSection>

        {/* ── 6. Contact & Schedule Studio ── */}
        <FrameSection id="g-contact" className="scroll-mt-16" inner="px-5 py-20 sm:px-10 sm:py-28">
          <div className="mb-10">
            <p className="font-mono text-caption tracking-wider text-faint uppercase">05 / CONTACT</p>
            <h2 className="mt-2 font-display text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-[42px]">
              写信或约个时间聊聊
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.08fr_1fr] lg:items-stretch">
            {/* Left: Clean Contact Form */}
            <div className="flex flex-col justify-between gap-7 rounded-[26px] bg-stage p-6 sm:p-9">
              <div className="flex flex-col gap-5">
                <div className="max-w-md">
                  <GlassSelect
                    label="交流主题"
                    placeholder="请选择主题"
                    options={topicOptions}
                    value={topic}
                    onValueChange={setTopic}
                  />
                </div>

                <div className="max-w-md">
                  <label className="mb-2 block px-1 text-body-sm font-medium text-foreground">你的称呼</label>
                  <GlassInput
                    size="lg"
                    value={sender}
                    onValueChange={setSender}
                    placeholder="怎么称呼你"
                    clearable
                    start={<HugeiconsIcon icon={PencilIcon} />}
                    className="w-full"
                  />
                </div>

                <form
                  className="@container flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:items-center"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const email = String(new FormData(e.currentTarget).get('email') || '').trim()
                    setSentTo(email)
                    const topicLabel = topicOptions.find((o) => o.value === topic)?.label || '交流'
                    const body = `你好世权，\n\n我是 ${sender || email}。\n主题：${topicLabel}\n期望时间：${whenText}${includeLinks ? '\n（附：欢迎回复交流并交换项目链接）' : ''}`
                    window.location.href = `mailto:csq666@muse.ai?subject=${encodeURIComponent(topicLabel)}&body=${encodeURIComponent(body)}`
                    notify('已为你生成邮件草稿', '收件人：csq666@muse.ai')
                  }}
                >
                  <div className="relative min-w-0 sm:flex-1">
                    <Field name="email" className="relative">
                      <FieldLabel className="mb-2 block px-1 text-body-sm font-medium text-foreground">回信邮箱</FieldLabel>
                      <GlassInput
                        size="lg"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@example.com"
                        clearable={false}
                        start={<HugeiconsIcon icon={Mail01Icon} />}
                        onValueChange={() => setSentTo('')}
                        className="w-full"
                      />
                      <div className="absolute inset-x-0 top-full mt-2 z-20">
                        <GlassInputError match="valueMissing" onShownChange={setMissing}>
                          请填写你的回信邮箱。
                        </GlassInputError>
                        <GlassInputError match="typeMismatch" onShownChange={setMismatch}>
                          邮箱格式似乎不正确。
                        </GlassInputError>
                      </div>
                    </Field>
                  </div>
                  <div
                    ref={submitSlot}
                    className={cx(
                      'sm:self-end transition-transform duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
                      room ? 'max-sm:translate-y-11' : '',
                    )}
                  >
                    <GlassButton type="submit" size="lg" material="tinted" className="bg-[#0071e3] text-white">
                      {sentTo ? '已打开邮件' : '发送邮件'}
                    </GlassButton>
                  </div>
                </form>

                <div className="pt-1">
                  <Checkbox label="邮件正文自动附带期望交流时段与自我介绍框架" checked={includeLinks} onChange={setIncludeLinks} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border-strong/50 pt-5">
                <GlassDialog>
                  <GlassDialogTrigger size="md" icon={<HugeiconsIcon icon={MailOpenIcon} />} iconPosition="start">
                    直接复制邮箱 · csq666@muse.ai
                  </GlassDialogTrigger>
                  <GlassDialogContent>
                    <GlassDialogTitle>给陈世权写信</GlassDialogTitle>
                    <GlassDialogDescription>
                      邮箱地址：csq666@muse.ai。你可以自定义主题直接唤起邮件应用，或一键复制地址。
                    </GlassDialogDescription>
                    <form
                      method="dialog"
                      className="mt-2 flex flex-col gap-4"
                      onSubmit={(e) => {
                        const subj = String(new FormData(e.currentTarget).get('subject') || '').trim()
                        if (subj) setMailSubject(subj)
                        window.location.href = `mailto:csq666@muse.ai?subject=${encodeURIComponent(subj || mailSubject)}`
                      }}
                    >
                      <input
                        name="subject"
                        aria-label="邮件主题"
                        defaultValue={mailSubject}
                        required
                        autoComplete="off"
                        className="-mx-1 h-12 rounded-full bg-current/8 px-5 text-body-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071e3]"
                      />
                      <GlassDialogFooter>
                        <GlassDialogClose type="button" onClick={() => copyText('csq666@muse.ai', '已复制邮箱')}>
                          复制邮箱
                        </GlassDialogClose>
                        <GlassDialogClose type="submit" variant="solid">
                          打开邮件应用 ↗
                        </GlassDialogClose>
                      </GlassDialogFooter>
                    </form>
                  </GlassDialogContent>
                </GlassDialog>
              </div>
            </div>

            {/* Right: Clean Time Preference Picker (GlassDateReel) */}
            <div className="flex flex-col items-center justify-between gap-6 rounded-[26px] bg-stage p-6 sm:p-9">
              <div className="w-full">
                <p className="font-mono text-caption text-faint uppercase">OPTIONAL SCHEDULE</p>
                <h3 className="mt-1 text-[20px] font-semibold tracking-tight text-foreground">期望交流时段</h3>
                <p className="mt-1 text-body-sm text-muted-foreground">
                  如需线上讨论项目，可以先选一个方便的时间，将自动填入左侧邮件正文。
                </p>
              </div>

              <div className="my-auto flex w-full flex-col items-center gap-5 py-2">
                <span id={dateLabelId} className="sr-only">
                  期望交流时段
                </span>
                <GlassDateReel
                  aria-labelledby={dateLabelId}
                  controller={dateCtrl}
                  defaultValue={futureAt(1, 9)}
                  minuteStep={5}
                  onValueChange={setScheduledIso}
                />
                <div className="flex flex-wrap justify-center gap-2">
                  <GlassButton
                    size="sm"
                    onClick={() => {
                      const h = Math.min(23, new Date().getHours() + 1)
                      dateCtrl.setValue(futureAt(0, h))
                    }}
                  >
                    一小时后
                  </GlassButton>
                  <GlassButton size="sm" material="tinted" className="bg-[#0071e3] text-white" onClick={() => dateCtrl.setValue(futureAt(1, 9))}>
                    明早 09:00
                  </GlassButton>
                  <GlassButton size="sm" onClick={() => dateCtrl.setValue(futureAt(nextMondayOffset(), 14))}>
                    下周一 14:00
                  </GlassButton>
                </div>
              </div>

              <div className="flex w-full items-center justify-between border-t border-border-strong/50 pt-4 font-mono text-caption text-muted-foreground">
                <span>UTC+8 · 重庆</span>
                <span aria-live="polite" className="text-foreground tabular-nums">
                  {whenText}
                </span>
              </div>
            </div>
          </div>
        </FrameSection>
      </main>

      {/* ── Minimalist Architectural Footer ── */}
      <footer className="w-full border-t border-rail">
        <div className={cx(COLUMN, 'flex flex-col justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center sm:px-10')}>
          <Rivets />
          <div>
            <p className="font-display text-[18px] font-semibold tracking-[-0.03em] text-foreground">
              CSQ666<span className="text-brand">.</span>
            </p>
            <p className="mt-1 text-caption text-muted-foreground">
              © 2026 陈世权 · 重庆邮电大学控制工程硕士
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-ui text-muted-foreground">
            <button type="button" onClick={(e) => onRequestSkinChange('ink', e.currentTarget)} className="hover:text-foreground transition-colors">
              手绘速写簿
            </button>
            <button type="button" onClick={(e) => onRequestSkinChange('liquid', e.currentTarget)} className="hover:text-foreground transition-colors">
              光影展厅
            </button>
            <a href="glass-book.html" className="hover:text-foreground transition-colors">
              玻璃样本册
            </a>
            <a href="https://github.com/csq66666666" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              GitHub ↗
            </a>
            <button
              type="button"
              onClick={() => handleJump('g-top')}
              className="press inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-caption text-foreground hover:bg-muted"
            >
              回到顶部 <HugeiconsIcon icon={ArrowUp02Icon} className="size-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Distraction-Free Rising GlassDialog Essay Reader */}
      <GlassDialog open={!!readingNote} onOpenChange={(open) => !open && setReadingNote(null)}>
        {readingNote && (
          <GlassDialogContent className="max-w-lg">
            <GlassDialogTitle>{readingNote.title}</GlassDialogTitle>
            <GlassDialogDescription>
              {readingNote.tag} · {readingNote.date} · 约 {readingNote.readTime}
            </GlassDialogDescription>
            <div className="my-2 flex max-h-[54dvh] flex-col gap-3.5 overflow-y-auto pr-1 text-body-sm leading-relaxed text-foreground/90">
              {readingNote.image && (
                <img
                  src={readingNote.image}
                  alt={readingNote.title}
                  className="w-full rounded-2xl border border-border object-cover"
                />
              )}
              {readingNote.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <GlassDialogFooter>
              <GlassDialogClose>关闭</GlassDialogClose>
              <GlassDialogClose
                variant="solid"
                onClick={() => {
                  window.location.href = readingNote.href
                }}
              >
                独立页阅读 ↗
              </GlassDialogClose>
            </GlassDialogFooter>
          </GlassDialogContent>
        )}
      </GlassDialog>

      {/* Clean Lightbox Dialog */}
      <GlassDialog open={!!previewArt} onOpenChange={(open) => !open && setPreviewArt(null)}>
        {previewArt && (
          <GlassDialogContent className="max-w-2xl">
            <GlassDialogTitle>{previewArt.title}</GlassDialogTitle>
            <GlassDialogDescription>{previewArt.meta}</GlassDialogDescription>
            <div className="my-2 overflow-hidden rounded-2xl border border-border bg-stage/60">
              <img
                src={previewArt.src}
                alt={previewArt.title}
                style={gradingStyle}
                className="max-h-[58dvh] w-full object-contain"
              />
            </div>
            <p className="text-body-sm text-muted-foreground">{previewArt.caption}</p>
            <GlassDialogFooter>
              <GlassDialogClose>关闭</GlassDialogClose>
              {previewArt.href && (
                <GlassDialogClose
                  variant="solid"
                  onClick={() => {
                    if (previewArt.href.startsWith('http')) window.open(previewArt.href, '_blank', 'noopener')
                    else window.location.href = previewArt.href
                  }}
                >
                  查看详情 ↗
                </GlassDialogClose>
              )}
            </GlassDialogFooter>
          </GlassDialogContent>
        )}
      </GlassDialog>

      <GlassToaster toaster={toast} title="通知" />
    </div>
  )
}

// ── Imperative Mount / Unmount & Wave Bridge for skin.js ───────────────────
let reactRoot = null
let hostEl = null

function resolveInitialTheme() {
  try {
    const saved = localStorage.getItem('csq-gemini-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {}
  return document.body.classList.contains('night') ? 'dark' : 'light'
}

function mount(container, onRequestSkinChange) {
  const initialTheme = resolveInitialTheme()
  document.documentElement.setAttribute('data-theme', initialTheme)
  document.documentElement.classList.toggle('dark', initialTheme === 'dark')
  document.documentElement.style.colorScheme = initialTheme
  if (!reactRoot || hostEl !== container) {
    reactRoot?.unmount()
    hostEl = container
    reactRoot = createRoot(container)
  }
  flushSync(() => {
    reactRoot.render(<GeminiSite onRequestSkinChange={onRequestSkinChange} />)
  })
}

function unmount() {
  if (reactRoot) {
    reactRoot.unmount()
    reactRoot = null
    hostEl = null
  }
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.classList.remove('dark')
  document.documentElement.style.colorScheme = ''
}

function sweepToSkin(button, targetSkin, work, change) {
  const colors = targetSkin === 'gemini' ? GEMINI_WAVE : targetSkin === 'liquid' ? LIQUID_WAVE : INK_WAVE
  if (!button) return false
  return sweepPage({
    ...sweepFrom(button, 'center'),
    work: work || Promise.resolve(),
    change,
    colors,
    tune: { gather: 260, snap: 210, run: 980, release: 540 },
  })
}

window.geminiGlass = { mount, unmount, sweepToSkin }
