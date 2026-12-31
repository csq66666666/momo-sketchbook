+++
title = "12 月 31 日 X 上 AI 大事：Grok 5 只给少数人试，Claude 答案被指拿去训 Grok，蚂蚁 124B 模型自己起草自己验"
summary = "12 月 31 日上午 9:01，马斯克在 X 宣布新模型定名 Grok 5、向少数选定用户开放 beta，称它在部分特斯拉/SpaceX 真实工程基准上超过所有公开前沿模型，但没公布分数、API 价格和公开发布日期；前一天《纽约时报》报道 SpaceX 一年多来用 Anthropic 的 Claude 输出改进 Grok、涉及数百人的项目已被叫停，马斯克在 X 回应称 Anthropic 例子只是「微观」数量、是他先切断访问，争议焦点在规模与谁先动手；蚂蚁 inclusionAI 则把 124B 视觉语言模型 LLaDA3.0-Air-Preview 权重以 MIT 许可放上 Hugging Face，自报自推测解码让通用任务端到端快 3.27 倍，但要 233GiB 和四张 GPU 才能跑。"
date = 2026-12-31
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 31 日晚 · 第 22 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
今年最后一晚，三件都绕着「谁的模型、谁说了算」：一个新模型只给少数人摸、一场关于拿对手答案训练自家模型的争吵、一套把起草和验收都塞进自己体内的开源权重。共同点是话都说得很满，能独立核对的部分却要一截一截看。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![SpaceX 位于加州霍桑的总部建筑](assets/spacex-hq-2026.webp)
@pin x=56 y=68 w=44 r=-1 z=3 kind=caption
▲ 资料图：SpaceX 霍桑总部。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SpaceX_Headquarters,_Hawthorne,_CA.jpg)，CC0，原图 5616×3744。
@pin x=0 y=52 w=30 r=2 z=1 kind=number
22
@pin x=0 y=80 w=31 r=-2 z=3 kind=note
**12 月 31 日 09:01**　马斯克在 X 定名 Grok 5，beta 只开给少数选定用户。
@pin x=34 y=85 w=31 r=1.5 z=3 kind=note
**12 月 30 日**　《纽约时报》称 SpaceX 用 Claude 输出训 Grok，马斯克在 X 回应。
@pin x=67 y=82 w=33 r=-1.5 z=3 kind=note
**12 月 30 日 16:16**　蚂蚁 LLaDA3.0-Air-Preview 权重上 Hugging Face，MIT 许可。
:::

::: canvas 1420
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 名字先到，分数没到：Grok 5
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
12 月 31 日上午 9:01（北京时间），马斯克在 X 发帖：新 Grok 模型「在部分特斯拉/SpaceX 真实工程基准上已经超过所有公开发布的前沿模型，而且还在变强，叫它 Grok 5 很合理」，并已向少数选定用户开放 Grok 5 beta，收集「还剩哪些粗糙边角」的反馈。这是 Grok 5 这个名字第一次被正式确认，也是这款模型第一次走出马斯克自家公司、交到外部测试者手里。

时间线值得记：几天前它还叫 Grok 4.8，马斯克 12 月 27 日晒过内部跑分，29 日说只在 SpaceX、特斯拉和可信伙伴内部测试、没有公开日期；两天后版本号直接跳过 4.8 到了 5，测试范围也从内部扩到少数外部用户。名字升了一整级，证据没有跟着升——原帖没有基准名称、没有分数、没有点名对手。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“版本号跳了一级，证据没跟上。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![SpaceX 位于加州霍桑的总部建筑](assets/spacex-hq-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ 资料图：SpaceX 霍桑总部。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SpaceX_Headquarters,_Hawthorne,_CA.jpg)，CC0，原图 5616×3744。马斯克原帖见 [X @elonmusk](https://x.com/elonmusk)。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**「超过所有公开前沿模型」限定在「部分」自家工程基准上，是马斯克本人的说法，xAI 没有发布技术报告、模型卡或任何可复核分数，独立榜单上也还没有 Grok 5。beta 只给选定用户，没有报名入口、API 定价和公开发布日期；它到底是 Grok 4.8 改名、继续训练的版本还是另一款模型，xAI 没有确认。普通用户今天用的仍是此前的公开版本。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 拿对手的答案练自家的：蒸馏之争
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 30 日，《纽约时报》援引十余名 SpaceX 现任与前任员工报道：SpaceX 一年多来用 Anthropic 模型的输出改进 Grok——也就是蒸馏，拿一个模型的答案训练另一个模型。报道称 Anthropic 高层投诉后，SpaceX 与特斯拉员工被告知访问「立即停用」，涉及数百名员工、用 Anthropic 的 AI 训练 Grok 的项目被叫停；更早在 1 月被切断后，一些工程师还用过个人账号和第三方服务绕道。蒸馏在行业里常见，但 Anthropic 和多数公司的服务条款都禁止未经许可拿它训练竞争系统。路透同日转述了这篇报道，Anthropic 与 SpaceX 当时均未回应路透置评请求。

马斯克同日在 X 回应，语气激烈，但细看没有否认用过：他说 Grok 用约 130 万亿 token 训练，「微观数量的 Anthropic 编程例子无关紧要」；又说切断访问的是他本人，理由是「污染数据」之争——SpaceX/特斯拉的数据被 Anthropic、OpenAI 或 Google 的工具碰过，不等于对方拥有这些数据；争议已迅速解决、访问几天内恢复，特斯拉上周还签了长期协议。报道方则回应：他们写的正是投诉之后由管理层下令停用。两边重叠的部分不少，吵的是规模和谁先动手。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“吵的不是用没用，是用了多少。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Anthropic 办公室前台与 Claude 标识](assets/anthropic-office-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 资料图：Anthropic 办公室。图片来源：[Babe.co.id 12 月报道配图](https://babe.co.id/audit-metr-agen-ai-anthropic-kewalahan/)，原图 1528×800。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**《纽约时报》的信源匿名，Anthropic 没有公开确认投诉与审计安排，马斯克说的特斯拉长期协议也没有另一方公告。两家还绑着大钱：Anthropic 的文件显示，它到 2029 年最多要向 SpaceX 支付 1205 亿美元买算力——对手、客户、供应商是同一对公司，这也是争议没有公开翻脸的可能原因之一，但这一步是推测，不是已证事实。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
130T
:::

::: canvas 1420
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 自己起草，自己验收：LLaDA3
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
12 月 30 日 16:16（北京时间），蚂蚁 inclusionAI 把 LLaDA3.0-Air-Preview 的权重放上 Hugging Face，MIT 许可。它是基于 Ling-3.2-Air 的视觉语言模型：总参数 124B、每 token 激活 5.5B 的稀疏 MoE，原生上下文 262144 token。卖点不在规模，在生成方式——自推测解码 Self-Spec：先用块扩散把一整块 token 并行起草出来，再用同一个模型的自回归路径一次前向把整块验收，不需要另外部署一个草稿模型。起草和验收共用同一套权重，这是它和常规投机解码最大的不同。

官方自报数字：与同一模型的普通自回归解码相比，通用任务端到端加速 3.27 倍，视觉语言任务 2.58 倍，智能体任务每步 2.44 倍；19 项基准里 AIME 2026 得 93.33、GPQA Diamond 86.11、OmniDocBench 1.5 得 90.82。权重真放出来了、MIT 可商用，这两点可查。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“草稿和考官，是同一个人。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![LLaDA3.0-Air-Preview 架构图：块扩散并行起草与自回归验收](assets/llada3-architecture-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ LLaDA3.0-Air-Preview 官方架构图。图片来源：[Hugging Face 模型卡](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview)，原图 3600×2400。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**09:01**　Grok 5 定名帖的北京时间
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**1205 亿美元**　Anthropic 到 2029 年向 SpaceX 买算力的上限
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**233GiB**　LLaDA3 权重全量下载体积
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**3.27 倍是蚂蚁自己在四张 BF16 GPU、单请求等特定设置下测的，速度与质量还是分开测的，模型卡自己写明加速随负载、硬件和服务设置变化；跑分同样是官方口径，独立复现还没出现。全量约 233GiB，官方路线要 Linux、四张支持 BF16 与 FlashAttention-3 的 GPU 和一个未合并的 SGLang 分支，没有托管 API——开源是真的，门槛也是真的，它还是 Preview。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
Grok 5 只给少数人试
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
对手的答案，自己的模型
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
自己起草自己验收
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
今年最后一晚，边界照样要看清。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[AICoder 12 月 31 日 Grok 5 beta 报道](https://aicoder.com/news/news-20261231-elon-musk-grok-5-beta-select-users-tesla-spacex-benchmarks)；[路透 12 月 30 日 SpaceX 蒸馏争议报道](https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/)；[TheWrap 12 月 30 日马斯克回应报道](https://www.thewrap.com/industry-news/tech/ny-times-responds-to-musk-calling-paper-worst-rag-over-spacex-tesla-ai-report/)；[Hugging Face LLaDA3.0-Air-Preview 模型卡](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview)。三张图来源、尺寸已注于图注；Grok 5 分数与发布日期、蒸馏规模与协议确认、LLaDA3 加速与跑分的独立复现，均已在正文标明未定。
:::
