+++
title = "12 月 26 日 X 上 AI 大事：22 万张卡 20 天训 3.6 万亿，蚂蚁 560B 开源，Kimi Flash 开了 API"
summary = "马斯克凌晨在 X 补上 Grok 训练的底牌：22 万块 GB300、约 130 万亿 token、20 天；蚂蚁把 560B 的 Ling-3.3-flash 以 MIT 协议开源；月之暗面首款 Flash 模型在 OpenRouter 开放调用，每百万输入 0.30 美元。"
date = 2026-12-26
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=72 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 26 日晚 · 第 12 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
圣诞假期没人歇着。今晚三件都在 X 上发酵：一台用 22 万张卡硬训的 3.6 万亿模型，一台 560B 直接开源的大模型，还有一台把价格压到每百万输入 0.30 美元的 Flash。拼算力、拼开放、拼便宜，三条路同时加速。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![机房里四台叠放的服务器，蓝色六边形格栅透着绿灯](assets/ling-servers-2026.webp)
@pin x=58 y=56 w=42 r=-1 z=3 kind=caption
▲ 资料图：数据中心服务器，非蚂蚁机房。图片来源：[FreshSynapse 12 月 26 日报道配图](https://freshsynapse.com/articles/ling-3-3-flash-open-weights-2026-12-26/)（Hippopx 公共领域），原图 910×512。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
12
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 26 日 01:03**　马斯克在 X 补发：22 万块 GB300，约 20 天训完 3.6 万亿循环模型。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 25 日 22:49**　OpenRouter 在 X 宣布 Kimi K3.2 Flash 上线，0.30/1.20 美元。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 26 日 15:00**　蚂蚁宣布 Ling-3.3-flash 以 MIT 协议开源，560B 总参。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=70 r=-1.2 z=4 kind=title
## 22 万张卡、20 天：马斯克把 Grok 的底牌摊开
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
上一期我们写 Grok 4.8 临阵换成 1.8 万亿循环模型时，3.6 万亿的后继者只说“约 20 天训完”。北京时间 12 月 26 日凌晨 1 时 03 分，马斯克在 X 把账本摊开了：SpaceX 现在用约 22 万块英伟达 GB300，训练一个 3.6 万亿参数、循环次数 k=2 的模型，目标约 130 万亿 token，约 20 天完成。他把效率归功于从第一性原理重写的 C/C++ 训练栈——旧的 JAX 栈扩不过约 4.5 万块 GPU，同样的训练要拖过 6 个月。今晨 8 时 27 分起他又连发两条回复：1.8 万亿模型在强化学习中，希望落在 Artificial Analysis 智能指数 49–55 分；3.6 万亿数据分布大幅改进，冲 60 分以上“很难，但不是不可能”；日历时间上的训练效率自今年 6 月以来约提升 50 倍，只是强化学习栈还没跟上训练栈。

为什么重要：这不是又一次参数军备竞赛的口号，而是把“软件栈决定能用多少卡”摆到了台面上。卡买得到，22 万张卡不互相等、不掉线地一起干活，靠的是网络与调度——他还特别提到星链的软件经验帮了大忙。谁能把集群真正捏成一台机器，谁的训练周期就从半年压到三周。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“旧栈要超过 6 个月。”
@pin x=52 y=25 w=48 r=1.8 z=2 kind=image
![马斯克 12 月 26 日凌晨 X 原帖截图：22 万块 GB300 约 20 天训 3.6 万亿循环模型](assets/grok-gb300-x-2026.webp)
@pin x=54 y=72 w=46 r=-1 z=3 kind=caption
▲ 马斯克 12 月 26 日 01:03 X 原帖截图（中英对照版）。图片来源：[IT之家 12 月 26 日报道配图](https://www.ithome.com/1/047/767.htm)，原图 1121×1675，此处裁取下半帖。原话：“SpaceX 现在只需约 20 天，就能在 22 万块 GB300 上训练 3.6 万亿循环（k=2）模型，目标约 130 万亿 token。”
@pin x=2 y=88 w=96 r=-.8 z=3 kind=note
**说清边界：**20 天、50 倍、49–55 分全是马斯克自述，xAI 与 Artificial Analysis 都没公布实测分数；20 天指预训练周期，模型还没训完，更没发布。卡数从 4.5 万涨到 22 万本身已解释了大部分提速，软件栈的真实贡献要等第三方核对。
:::

::: canvas 1100
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 蚂蚁把 560B 塞进 MIT：Ling-3.3-flash 开源
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
北京时间 12 月 26 日 15 时，蚂蚁集团宣布开源 Ling-3.3-flash：原生多模态混合专家模型，总参数 560B、每 token 激活 25B，文本、图像、视频都能读，上下文 100 万 token，权重以 MIT 协议放在 Hugging Face 与 ModelScope，演示在官方 X 账号 @AntLingAGI 上。蚂蚁称它在 Artificial Analysis 智能指数（v5.1.1）拿到 41 分，比同规模的上一代高 11 分，是开源 Flash 模型第一、全部开源模型第二；同硬件长上下文吞吐最高提升 2.75 倍。API 价格也写明了：每百万输入 2.2 元、输出 8.8 元，缓存输入 0.22 元。

MIT 的分量在于干净：没有收入门槛、没有自定义条款，公司可以下载、微调、拿去卖产品。这在同级大模型里仍是少数派。但“开源”不等于“家里能跑”——权重约 567GB，官方配方起步就是 8 张 141GB 级 GPU 或 4 张 GB300，它是机房的模型，不是桌面的。
@pin x=52 y=18 w=48 r=2.5 z=5 kind=quote
560B，MIT。
@pin x=54 y=30 w=46 r=-1.5 z=3 kind=text
短板也写在模型卡自己的表里：由 Artificial Analysis 实测的 FrontierCode-AA 2.0 编程项，它 23.9 分、九个对比模型里垫底，远低于 Claude Opus 5.5 的 46.9；部分智能体基准的题目还被蚂蚁改过（SkillsBench 改 32/87、Toolathlon 改 28/108），分数不能和原榜直接比。41 分的方向可信，编程要另算。
@pin x=0 y=70 w=42 r=2 z=2 kind=number
41分
@pin x=40 y=80 w=60 r=-.7 z=3 kind=note
**没定的事：**41 分等成绩以厂商自报与模型卡转述为主，独立复现还在路上；直连 API 仍绑个人支付宝，企业账户暂不支持，OpenRouter 也还没上架。先看第三方复测，再决定要不要为 567GB 权重腾硬盘。
:::

::: canvas 1550
@pin x=66 y=0 w=34 r=2 z=1 kind=number
$0.30
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## Kimi 首款 Flash 开了 API：百万上下文，3 毛一百万
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
北京时间 12 月 25 日 22 时 49 分，OpenRouter 在 X 宣布：月之暗面的 Kimi K3.2 Flash 上线。这是 Kimi 家族第一款 Flash 模型，主打快和便宜——100 万 token 上下文，原生读图像和视频，每百万输入 0.30 美元、输出 1.20 美元，缓存读取只要 0.006 美元。模型 12 月 22 日已在 Kimi 产品里发布，但自家 API 平台一直让客户找销售谈；这次 OpenRouter 成了第一个自助调用入口，由月之暗面自己供货、直达不路由。Artificial Analysis 给它（最高推理档）智能指数 44 分，甚至略高于自家旗舰 K3.1 Pro。

便宜有便宜的代价。它的推理关不掉、默认最高档，输出 token 涨得快，单任务平均要吐约 29.7 万 token——单价低，总账未必低，日常活月之暗面自己都建议调到低/高档。它还有三个自曝的毛病：爱过度解释、最高档爱过度思考、探索文件容易越界。权重承诺“未来几周”开放，至今没下文，自家 API 平台也仍未自助开通。
@pin x=50 y=15 w=50 r=-1.8 z=2 kind=image
![月之暗面官方基准图：Kimi K3.2 Flash 与 DeepSeek、MiniMax、GPT、Claude 的多项对比](assets/kimi-flash-bench-2026.webp)
@pin x=54 y=76 w=46 r=1 z=3 kind=caption
▲ 月之暗面官方技术博客的基准对比图（最高推理档，编码项用 Claude Code 框架）。图片来源：[Kimi 官方博客](https://www.kimi.com/en/blog/kimi-k3-2-flash)，原图 7680×11315，此处等比缩小。OpenRouter 上线原帖见其 X 账号 @OpenRouter 12 月 25 日 22:49。
@pin x=0 y=90 w=31 r=-2 z=3 kind=note
**22 万块**　GB300 训练集群规模

**约 20 天**　3.6 万亿模型预训练周期（自述）
@pin x=34 y=93 w=31 r=1.5 z=3 kind=note
**560B / 25B**　Ling-3.3-flash 总参 / 激活

**2.2 元**　每百万输入 token
@pin x=69 y=90 w=31 r=-1 z=3 kind=note
**0.30 美元**　Kimi Flash 每百万输入

**44 分**　AA 智能指数（最高档）
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一晚
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
卡海炼模型
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
大模型开源
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
便宜也开卖
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
拼的从参数，变成了账本。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[马斯克 12 月 26 日凌晨原帖经 IT之家转载核对](https://www.ithome.com/1/047/767.htm)；[马斯克今晨两条回复（AA 目标与 50 倍效率）](https://x.com/elonmusk/status/2136622744225657059)；[AICoder 对两条回复的梳理](https://aicoder.com/news/news-20261226-elon-musk-xai-1-8t-3-6t-aa-index-50x-training)；[蚂蚁 Ling-3.3-flash 开源公告](https://www.businesswire.com/news/home/20261225944009/en/Ant-Group-Open-Sources-Ling-3.3-flash-with-Major-Agentic-Gains-and-Up-to-2.75x-Throughput-at-the-Same-Model-Scale)；[inclusionAI 模型卡](https://huggingface.co/inclusionAI/Ling-3.3-flash)；[OpenRouter 的 Kimi K3.2 Flash 页面](https://openrouter.ai/moonshotai/kimi-k3.2-flash-20261221)；[月之暗面官方技术博客](https://www.kimi.com/en/blog/kimi-k3-2-flash)。三张图均为真实截图、官方图表或资料图，来源与尺寸已注于图注；马斯克的训练数字为自述，未经第三方复现。
:::
