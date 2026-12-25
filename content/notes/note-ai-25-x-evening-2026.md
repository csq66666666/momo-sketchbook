+++
title = "12 月 25 日 X 上 AI 大事：Grok 临阵换模型，无方向盘的车自己送上门，写代码的人不再盯终端"
summary = "马斯克在 X 宣布 Grok 4.8 改用 1.8 万亿参数循环模型，特斯拉首辆私人 Cybercab 自己开到买家家门口，Claude Code 之父公开新工作流：95% 的活在云端项目里跑。"
date = 2026-12-25
stage = "萌芽"
+++

::: canvas 880
@pin x=1 y=0 w=70 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 25 日晚 · 第 10 期
@pin x=0 y=7 w=46 r=-1.5 z=4 kind=lede
今晚这三件都先在 X 上露面，也都把“人还站在哪儿”往后推了一步：模型临发布换了大脑，汽车没有方向盘自己送货上门，写代码的人连终端都不再盯着，只等一排待批的决定。
@pin x=43 y=13 w=57 r=1.6 z=2 kind=image
![特斯拉 Cybercab 订购页：金色双座车停在城市街道边，页面写着每月 299 美元](assets/cybercab-order-2026.webp)
@pin x=60 y=50 w=38 r=-1 z=3 kind=caption
▲ Cybercab 订购页截图。图片来源：[Electrek 12 月 23 日报道配图](https://electrek.co/2026/12/23/tesla-first-cybercab-delivery-mkbhd-bet-stunt/)，原图 1600×765。首交原帖见 [X @elonmusk](https://x.com/elonmusk/status/2135784277367533998)。
@pin x=1 y=46 w=30 r=2 z=1 kind=number
10
@pin x=2 y=68 w=30 r=-2 z=3 kind=note
**12 月 24 日 00:57**　买家马特·霍尔姆在 X 发帖“Arrived!”，金色 Cybercab 已停到他家门口。
@pin x=35 y=74 w=30 r=1.5 z=3 kind=note
**12 月 24 日 03:36**　Claude Code 创建者鲍里斯·切尔尼在 X 发出 12 条工作流长帖。
@pin x=68 y=66 w=30 r=-1.5 z=3 kind=note
**12 月 25 日 06:08**　马斯克在 X 宣布 Grok 4.8 改用 1.8 万亿参数循环模型。
:::

::: canvas 1140
@pin x=62 y=0 w=36 r=3 z=1 kind=number
01
@pin x=2 y=3 w=66 r=-1.2 z=4 kind=title
## Grok 4.8 临阵换将：1.8 万亿参数循环模型顶上
@pin x=3 y=20 w=43 r=.6 z=3 kind=text
北京时间 12 月 25 日清晨 6 时 08 分，马斯克在 X 改了主意：Grok 4.8 不用原定的 1.7 万亿参数非循环模型了，改用 1.8 万亿参数的循环（looped）模型，理由是后者在自家测试中“远远胜出”。新模型已进入强化学习阶段、还在爬升，圣诞节后不久至少放出一个测试版。六天前他的路线图正好相反：1.7 万亿先以 4.8 之名发布，1.8 万亿三四周后作为 4.9 跟上；如今 4.9 的模型被提前扶正，1.7 万亿那台还发不发，他没说。

循环模型的做法是让同一组网络层被反复使用，信息在同一套权重里多绕几圈，用更深的有效计算换质量，而不是靠堆更多参数。更大的后继者也已开工：3.6 万亿参数循环模型开始训练，带更多不重复数据，马斯克估计约 20 天训完，也就是明年 1 月中旬；但他 12 月 22 日已说明，这台太大、不好高效对外服务，定位是当“老师”和强化学习评分员，教更小的模型。
@pin x=49 y=18 w=50 r=-2 z=5 kind=quote
“远远胜出。”
@pin x=52 y=27 w=46 r=1.8 z=2 kind=image
![马斯克 12 月 22 日在 X 回复网友，说明 3.6 万亿模型将作老师与评分员](assets/grok-looped-x-2026.webp)
@pin x=55 y=58 w=43 r=-1 z=3 kind=caption
▲ 马斯克 12 月 22 日 X 回复截图：3.6 万亿模型“太大，无法高效服务”，将作老师与强化学习评分员。图片来源：[BigGo Finance 12 月 25 日报道所附 X 截图](https://finance.biggo.com/news/0cc7ae9d-b505-40f6-a74b-89c87bd15a3a)，原图 1644×1101。12 月 25 日原帖见 [X @elonmusk](https://x.com/elonmusk/status/2136222634945790377)。马斯克原话：“我们决定 Grok 4.8 用 1.8 万亿循环模型，因为它远远胜过了 1.7 万亿非循环模型。”
@pin x=8 y=82 w=84 r=-.8 z=3 kind=note
**说清边界：**这仍是一条帖子加一个承诺。截至今晚，xAI 没有公布 Grok 4.8 的模型卡、基准分数、价格和确切发布日，“远远胜出”只是自家说法，外界无从核对。测试版真到手、能和在售模型同台比过，才算数。
:::

::: canvas 1000
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=30 y=2 w=68 r=1 z=4 kind=title
## 首辆私人 Cybercab：没有方向盘，自己送上门
@pin x=4 y=22 w=44 r=-1 z=3 kind=text
北京时间 12 月 24 日凌晨，奥斯汀特斯拉车主俱乐部主席马特·霍尔姆在 X 只发了一个词：“Arrived!”——一辆金色双座 Cybercab 无人驾驶，自己开到他家门口的街边。十分钟后马斯克确认：这是首辆交付给外部客户的 Cybercab，并补了一句“它自然是自己送上门的”。这车没有方向盘、没有踏板，2024 年亮相，今年先在奥斯汀投入商用运营，11 月才向受邀私人买家开放订购；当天晚些时候，第二位私人买家也在 X 晒出了自己的金色 Cybercab。
@pin x=52 y=20 w=46 r=2.5 z=5 kind=quote
Arrived!
@pin x=56 y=32 w=42 r=-1.5 z=3 kind=text
价格和条条框框同样写在明处：车价 29,990 美元，霍尔姆含税费共付约 32,300 美元；想让它动起来，还得每月交 299 美元的自动驾驶订阅费（首月免费），且只能在特斯拉划定的机器人出租车区域内跑，目前包括奥斯汀、达拉斯和迈阿密部分地区。家里还充不了电——它不支持家用慢充，得自己去超级充电站，由工作人员插枪。进车道最后几米，霍尔姆是靠中控屏上的虚拟摇杆挪的，屏幕还警告该模式不适用于公共道路。
@pin x=2 y=66 w=40 r=2 z=2 kind=number
$299
@pin x=38 y=78 w=60 r=-.7 z=3 kind=note
**没定的事也不小：**美国国家公路交通安全管理局对 Cybercab 安全认证的调查仍在进行，联邦标准要求的刹车踏板、后视镜等它都没有，调查尚无结论；马斯克自己也说绝大多数 Cybercab 仍将归特斯拉所有，年内只卖“几辆”，订阅费他还嫌贵、说该降到每月 115 美元左右，但至今没降。首交是真的，量产走进普通人家，还远不是。
:::

::: canvas 1200
@pin x=66 y=0 w=32 r=2 z=1 kind=number
95%
@pin x=2 y=3 w=64 r=-1 z=4 kind=title
## Claude Code 之父改行当“批奏折的”：95% 的活在云端
@pin x=3 y=19 w=45 r=.8 z=3 kind=text
北京时间 12 月 24 日凌晨 3 时 36 分，2024 年创建 Claude Code 的鲍里斯·切尔尼在 X 发出 12 条长帖，复盘自己一年来的用法大变样：95% 的工作在桌面端 Projects 里完成，剩下 5% 在 Slack 里派活，本地命令行很少再打开。半年前他把活全搬上云端，Claude 在云上连续跑几小时、几天甚至几周，不用守着笔记本；本地会话只留给修 Wi-Fi、清硬盘这类本机杂事。权限也全开 Auto Mode——由另一个 Claude 判断每条工具调用放不放行，省得人一遍遍点“同意”。

他给的另外几条同样实在：给仓库配一个 verify 技能，让 Claude 端到端自测、还要主动试着把改动弄坏；提示词只说目标不说步骤，像对同事交代一样；用 Routines 每周自动清死代码、修不稳定测试、更新文档。最重的一句在后面：Anthropic 内部如今大部分代码审查、合并请求维护和批准，已由 Claude 自己承担。边界是，这套打法跑在有团队、有完备自动检查的大仓库上，Projects 还在逐步开放；小项目照搬二十条并行线程，只会先把额度烧完。他的原话里，人的活已经变成定目标、给证据、答只有人能答的问题。
@pin x=52 y=24 w=47 r=-1.8 z=2 kind=image
![切尔尼的 Claude Code 项目界面：左侧一排待批准的合并请求，右侧是等待他决定的任务](assets/claude-code-projects-2026.webp)
@pin x=56 y=50 w=42 r=1 z=3 kind=caption
▲ 切尔尼在 X 晒出的 Projects 界面：看不到代码，只有排队等他批准的决定。图片来源：[Sam Zhong 12 月 24 日长文所引切尔尼 X 截图](https://www.jiayouzhong.com/blog/how-boris-cherny-uses-claude-code)，原图 2000×1287。原帖串见 [X @bcherny](https://x.com/bcherny/status/2135821781680509089)。
@pin x=6 y=80 w=30 r=-2 z=3 kind=note
**1.8 万亿**　Grok 4.8 新参数量

**3.6 万亿**　已开训的后继模型，约 20 天训完
@pin x=40 y=84 w=30 r=1.5 z=3 kind=note
**29,990 美元**　Cybercab 车价

**299 美元/月**　自动驾驶订阅费
@pin x=72 y=79 w=27 r=-1 z=3 kind=note
**95%**　切尔尼在云端项目里的工作占比
:::

::: canvas 660
@pin x=2 y=0 w=50 r=-1.5 z=4 kind=title
## 记下这一晚
@pin x=4 y=18 w=44 r=-2.5 z=3 kind=scribble
模型换大脑
@pin x=48 y=30 w=48 r=2 z=3 kind=scribble
汽车送自己
@pin x=18 y=46 w=52 r=-1 z=3 kind=scribble
人只批奏折
@pin x=55 y=58 w=43 r=1.2 z=4 kind=quote
人的位置，又往后退了一格。
@pin x=2 y=76 w=96 r=0 z=2 kind=caption
来源：[马斯克 Grok 4.8 原帖](https://x.com/elonmusk/status/2136222634945790377)；[Business Upturn 对换模型与未公布事项的核查](https://obnews.co/Index/flowNewsDetail/id/19136148.html)；[BigGo Finance：1.8 万亿循环模型与 3.6 万亿训练进度](https://finance.biggo.com/news/0cc7ae9d-b505-40f6-a74b-89c87bd15a3a)；[马斯克 Cybercab 首交原帖](https://x.com/elonmusk/status/2135784277367533998)；[霍尔姆“Arrived!”原帖](https://x.com/mattholm3/status/2135781925860110636)；[TechCrunch：首辆私人 Cybercab 与联邦调查](https://techcrunch.com/2026/12/23/tesla-delivers-its-first-cybercab-to-a-private-customer/)；[Electrek：价格、订阅与第二位买家](https://electrek.co/2026/12/23/tesla-first-cybercab-delivery-mkbhd-bet-stunt/)；[切尔尼工作流长帖串](https://x.com/bcherny/status/2135821781680509089)；[Sam Zhong 对长帖串的逐条梳理](https://www.jiayouzhong.com/blog/how-boris-cherny-uses-claude-code)。三张图均为真实截图或报道配图，来源与尺寸已注于图注；X 原帖页今晚对本站浏览器返回 403，发布时间与原话经帖子编号换算并与多家二手报道交叉核对。
:::
