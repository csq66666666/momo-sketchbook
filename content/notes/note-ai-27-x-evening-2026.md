+++
title = "12 月 27 日 X 上 AI 大事：Grok 4.8 内部跑分 56.8，Antigravity 能一键上线，Codex 假期连日重置"
summary = "马斯克今天在 X 晒出 Grok 4.8 内部 AA 图：56.8 分、47 款旗舰里排第 6，比上代跳 22.4 分，但仍落后 Neon；谷歌 Antigravity 宣布所有用户可从云端智能体直接部署应用，文档却仍限 Pro/Ultra；OpenAI 第二次假期重置今晨完成，第三次最迟明早 8 点落地。"
date = 2026-12-27
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 27 日晚 · 第 14 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
圣诞周的 X 还在连轴转。今晚三件：一张把 Grok 4.8 抬到第 6 名的内部跑分图，一句「所有用户都能一键上线」的谷歌官宣，和一颗被连按三天的 Codex 重置按钮。分数、部署、额度——拼的都是谁先把东西交到用户手里。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![谷歌 Antigravity 官方文档「部署与托管应用」页面截图](assets/antigravity-docs-2026.webp)
@pin x=56 y=52 w=44 r=-1 z=3 kind=caption
▲ 谷歌 Antigravity 官方文档截图：从云端智能体直接发布应用，最多 10 个免费在线应用。图片来源：[Poixe AI 12 月 27 日报道配图](https://poixeai.github.io/blog/posts/en/antigravity-deploy-apps-cloud-run/)，原图 980×430。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
14
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 27 日**　马斯克晒 Grok 4.8 内部 AA 图：56.8 分，排第 6。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 27 日凌晨**　Antigravity 负责人宣布：所有用户可从云端智能体部署应用。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 27 日 09:21**　Tibo 确认第二次重置完成，第三次最迟明早 8 点。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 56.8 分排第 6：马斯克晒出 Grok 4.8 内部跑分
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
上一期写的是 22 万张卡怎么训 3.6 万亿，今天新进展是分数。北京时间 12 月 27 日，马斯克在 X 回复 Epic Games 首席执行官蒂姆·斯威尼时称，未发布的 Grok 4.8 已在多项基准上超过谷歌 Gemini 4 Neon；约半小时后他贴出内部版 Artificial Analysis 智能指数（v5.1.1）对比图：代表 4.8 的 1.8 万亿循环模型拿到 56.8 分，在 47 款公开旗舰里排第 6，比上代 Grok 4.7 的 34.4 分（第 26 名）跳了 22.4 分，也越过 Gemini 4 Carbon 的 55.3 与 Claude Opus 5.5 的 55.1。他还说图是「上一次」的结果，此后又有改进。

但同一张图也写清了差距：综合分仍落后第 4 名 Neon 的 59.4 分达 2.6 分，距榜首 Claude Opus 5.6 的 65.2 分差 8.4 分——单项赢几场，不等于总分领先。马斯克自己补了后半句：如果网传 Neon 2 的成绩属实，大概得靠在训的 3.6 万亿模型才能匹敌。图里还有换将的账：被放弃的 1.7 万亿基座 32.6 分，1.8 万亿基座 38.1 分，强化学习再抬 18.7 分到 56.8。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“多项已超 Neon，总分还差 2.6。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![马斯克贴出的 Artificial Analysis 智能指数对比柱状图，1.8 万亿模型 56.8 分](assets/grok-48-aa-chart-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ 马斯克 12 月 27 日在 X 贴出的内部 AA 指数对比图。图片来源：[17173 转 IT之家 12 月 27 日报道配图](https://news.17173.com/content/12272026/153247243.shtml)，原图 1200×587。
@pin x=2 y=88 w=96 r=-.8 z=3 kind=note
**说清边界：**56.8 是马斯克自晒的内部图，不是 AA 公开榜单条目，AA 官网仍只有 Grok 4.7；4.8 没有模型 ID、定价和确切上线日，圣诞后测试版仍是承诺。Neon 2 成绩为网传，未经谷歌确认。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 谷歌说「所有用户」：Antigravity 聊天就能上线应用
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
北京时间 12 月 27 日凌晨，谷歌 Antigravity 负责人 Varun Mohan 在 X 宣布：所有 Antigravity 用户现在都能直接从托管在 Google Cloud 的云端智能体部署自己的应用，官方账号此前也演示了把全栈应用发到 .cloud.run 地址。意思很直白：编程智能体不再停在聊天窗口里的预览，你说一句「做出来并部署」，它把托管（Cloud Run）、数据库（Firestore）和 Google 登录（Firebase Auth）一起配好，交回一个能打开的 HTTPS 链接，全程不用打开云控制台。符合条件的个人账号有最多 10 个免费在线应用，不用绑卡。

为什么重要：AI 编程的最后一公里一直是部署——服务器、域名、数据库、登录，样样劝退新手。谷歌把这一步吞进对话里，等于把「会写代码」和「产品上线」之间的门槛又砍掉一截，个人小工具和原型会先受益。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
做完，直接上线。
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Varun Mohan 12 月 26 日 X 原帖截图：所有 Antigravity 用户可从云端智能体部署应用](assets/antigravity-deploy-x-2026.webp)
@pin x=58 y=82 w=42 r=-1 z=3 kind=caption
▲ Varun Mohan（@_mohansolo）原帖截图。图片来源：[Poixe AI 12 月 27 日报道配图](https://poixeai.github.io/blog/posts/en/antigravity-deploy-apps-cloud-run/)，原图 1124×1124，此处等比缩小。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**官宣说「所有用户」，官方文档却仍写明免费部署只限个人 AI Pro / Ultra 账号，免费版、AI Plus 和工作/学校账号不在内；云端会话本身已对所有个人档开放，部署这一步的口径还没对齐。只能从云端智能体部署，本地会话不行；免费档单实例、单区域，超了要升级付费项目。免费账号到底能不能部署，这两天实测才算数。
:::

::: canvas 1100
@pin x=66 y=0 w=34 r=2 z=1 kind=number
100%
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 重置按钮连按三天：Codex 假期额度今晨再回满
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
OpenAI 的 Codex 负责人 Tibo（@thsottiaux）这个假期在 X 上连发重置令。第二次假期重置北京时间今天 06:21 开始下发，09:21 他确认：「Plus 重置有点卡住，但现在完成了。明天还有一次庆祝节日，最迟太平洋时间下午 4 点落地。」换算过来，第三次最迟北京时间 12 月 28 日早 8 点到账。第一次已在 12 月 26 日凌晨 5 点完成；他还回复网友试探「接下来几天每天都重置一次，怎么样」——那句是玩笑式试探，不算排期。

这类自动重置不用领取、不会存进账户，就是把已用掉的额度计数清回去，套餐上限本身不变。为什么值得写：圣诞周三家都在抢开发者——Anthropic 的假期用量减半计费到 1 月 3 日，谷歌 Antigravity 也刚全员重置。额度战争打的其实是习惯：谁让你假期把活堆在谁家干完，谁就赢下开年。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“明天还有一次。”
@pin x=54 y=30 w=46 r=1.5 z=3 kind=text
实用提醒有两条。手里有存着的手动重置券的，这几天别用——自动重置紧跟着来，券不会退，等于白扔；OpenAI 帮助中心还写明付费即时重置购买已暂停。想确认自己到没到账，看用量页回没回 100%，别反复刷。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**56.8 / 第 6**　Grok 4.8 内部 AA 分（自晒）
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**10 个**　Antigravity 免费在线应用上限（Pro/Ultra）
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**12 月 28 日 08:00 前**　Codex 第三次重置最迟落地
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**三次重置都来自 Tibo 的 X 发帖而非帮助中心公告，覆盖哪些档位、5 小时与每周窗口是否都刷，官方未逐项公布，以自己用量页为准；「每天重置」只是回复里的试探。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一晚
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
内部图排第六
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
聊天即上线
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
按钮连按三天
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
假期不歇，额度与分数齐飞。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[马斯克 Grok 4.8 跑分经 IT之家/17173 转载核对](https://news.17173.com/content/12272026/153247243.shtml)；[BlockBeats 12 月 27 日快讯](https://en.theblockbeats.news/flash/384887)；[Modelflare 对内部图的核查](https://modelflare.dev/articles/grok-4-8-preview-aa-analysis)；[Varun Mohan 官宣与谷歌文档对照](https://poixeai.github.io/blog/posts/en/antigravity-deploy-apps-cloud-run/)；[Tibo 第二次重置完成与第三次预告核实](https://blog.8ooc.cn/posts/codex-quota-reset-1226/)；[OpenMead 对重置规则与付费暂停的梳理](https://openmead.com/en/guides/codex-christmas-resets-instant-reset-paused/)。三张图均为真实截图或官方文档图，来源与尺寸已注于图注；Grok 分数为内部自晒、Neon 2 为网传，均已在正文标明。
:::
