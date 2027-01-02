+++
title = "1 月 2 日 X 上 AI 大事：Optimus Gen 3 无遥控踢球，Neuralink 植入者过 30 人，Antigravity 新年重置额度"
summary = "1 月 1 日，Tesla 在 X 放出 Optimus Gen 3 首段公开视频，称两台机器人户外一对一踢球、合抬沙发全程自主、无人遥控，马斯克同日在 X 与 Yann LeCun 对谈时披露其视觉架构：卷积编码加一串小 Transformer，约每 55 毫秒出一个动作，但自主性仍是 Tesla 自述、机器人未售、无价格与交付日期；Neuralink 总裁 DJ Seo 同日在 X 发新年信，称植入者三年间从 1 人增至 30 多人、部分渐冻症患者能重新说话，关键试验首例已于上月植入，但设备仍属研究阶段、未获批上市；Google 的 Varun Mohan 同日在 X 宣布 Antigravity 全部 Gemini 额度新年重置，并称 2026 年发了 318 个版本、2027 年会让今年显得慢，重置只是回满计数、套餐上限不变。"
date = 2027-01-02
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2027 年 1 月 2 日晚 · 第 26 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
新年头两天，X 上三件都不是新模型：一台机器人上场踢球、一枚脑机接口数到第 30 多个人、一款编程工具把额度清零重来。身体、脑子、工具，都在往前挪一格。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![两台 Tesla Optimus Gen 3 机器人合力抬起一张蓝色沙发](assets/optimus-gen3-sofa-2027.webp)
@pin x=56 y=68 w=44 r=-1 z=3 kind=caption
▲ Tesla 官方视频画面：两台 Optimus Gen 3 合抬沙发。图片来源：[Techtember 1 月 1 日报道配图](https://techtember.news/article/tesla-shows-optimus-gen-3-humanoid-robots-playing-soccer-carrying-sofa-december-31/)，原图 1400×788。
@pin x=0 y=52 w=30 r=2 z=1 kind=number
26
@pin x=0 y=80 w=31 r=-2 z=3 kind=note
**1 月 1 日**　Tesla 放出 Optimus Gen 3 视频，称踢球抬沙发全程自主、无遥控。
@pin x=34 y=85 w=31 r=1.5 z=3 kind=note
**1 月 1 日**　Neuralink 称植入者过 30 人，部分渐冻症患者能重新说话。
@pin x=67 y=82 w=33 r=-1.5 z=3 kind=note
**1 月 1 日**　Antigravity 全部 Gemini 额度新年重置，2026 年共发 318 个版本。
:::

::: canvas 1420
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 没人遥控，先踢一场球：Optimus Gen 3
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
美国时间 12 月 31 日（北京时间 1 月 1 日凌晨），Tesla 在 X 放出第三代人形机器人 Optimus Gen 3 的首段公开视频，约 159 秒，另有一段约 3 分钟的一对一足球赛。画面里两台机器人在帕洛阿尔托工程总部的户外草坪上跑动、带球、防守、穿裆过人，随后合抬一张蓝色沙发、拧粗螺栓、把货架上的水果和盒子分拣进筐；训练区里一台机器人第一次没捡起掉落的红球，退后调整重心，第二次成功。Tesla 在原帖里把话说满：「你看到的一切都是自主的、没有遥控，完全靠机器人自己的摄像头和机载 AI 算力。」

同一天，马斯克在 X 与 Yann LeCun 对谈，难得把架构摊开：没有任何大模型能以足够低的功耗和延迟实时控制机器人，难点是把海量视频语义压缩后约每 50 毫秒处理一次；Optimus 用卷积模块做第一步压缩，后面跟一串小而密的 Transformer，绝大部分智能在编码侧。动作约每 55 毫秒出一个，视觉处理约 110 毫秒，在 AI4 芯片上流水线并行。Tesla AI 负责人 Ashok Elluswamy 补充，Gen 3 躯干和手的自由度比上一代多得多，最新软件已能连续踢球一小时以上。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“智能的大头，在看懂画面的那一侧。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![两台 Tesla Optimus Gen 3 机器人合力抬起一张蓝色沙发](assets/optimus-gen3-sofa-2027.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ Tesla 官方视频画面。图片来源：[Techtember 1 月 1 日报道](https://techtember.news/article/tesla-shows-optimus-gen-3-humanoid-robots-playing-soccer-carrying-sofa-december-31/)，原图 1400×788。原帖见 [X @Tesla](https://x.com/Tesla)。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**「全自主、无遥控」是 Tesla 自述，视频本身无法独立核实，拍了多少条、失败多少次没有公布；视频字幕也写明机器人未售、性能与外观可能变化。没有价格、没有规格表，对外交付目标已推到 2027 年底——Gen 3 原计划 2026 年一季度亮相，实际晚了约九个月。马斯克说它「一年左右能踢到 FIFA 精英水平」，那是预测，不是排期。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 从 1 个人到 30 多个人：Neuralink
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
1 月 1 日，Neuralink 联合创始人兼总裁 DJ Seo 在 X 发出新年信：三年前第一台植入时只有 1 名参与者，如今已超过 30 人。「他们靠意念控制电脑和机械臂，一些渐冻症患者能重新说话。」他还说，公司关键试验（pivotal trial）的首名参与者已于上月完成植入——这与 12 月公布的 LINK 试验首例对应，该试验面向手臂功能严重受损的渐冻症患者，计划招募最多 20 人，测的是靠意念点击、滚动、打字。2026 年 9 月时马斯克报的数字是 21 人，也就是说一个季度至少多了 9 人。

Seo 花了不少篇幅讲「把活收回自己手里」：公司自建了病理与化学表征实验室，原来外包要几个月的工作，现在几天、甚至几小时完成；加上「还在保密的其他项目」，他称 2027 年进度会大幅加速。同日 Neuralink 还把内部 2026 年回顾视频发上 X，里面有参与者用机械臂吃饭、渐冻症患者的话被解码成语音等画面，年内里程碑包括通道数从 1000 升到 3000、新一代手术机器人。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“三年，从 1 个人到 30 多个人。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Neuralink 首名植入者 Noland Arbaugh 戴着浅色帽子与耳机](assets/neuralink-noland-2027.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 资料图：Neuralink 首名植入者 Noland Arbaugh（2025 年）。图片来源：[Wikimedia Commons](https://en.wikipedia.org/wiki/Noland_Arbaugh)，本图 1280×720。新年信见 [X @djseo](https://x.com/djseo)。
@pin x=0 y=74 w=96 r=.7 z=3 kind=note
**没定的事：**30 多人的确切人数、试验地点与新的安全性结果，Seo 都没有公布；这些都是公司自述。设备仍属研究阶段、未获 FDA 批准上市，LINK 试验主要结果预计 2028 年底才出，获批产品最早也要 2029 年。能重新说话的是部分参与者，不等于所有植入者。
:::

::: canvas 1420
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 额度清零，新年重来：Antigravity
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
1 月 1 日，Google DeepMind 的 Varun Mohan 在 X 宣布：「我以一次重置开启新年——Antigravity 上全部 Gemini 额度重置。2026 年产品更新已经很多，但 2027 年会让它显得像个慢年份。」这是圣诞前夜那次之后、九天内的第二次假期重置；再往前，12 月 5 日庆祝周活 500 万时也重置过一次。假期把额度烧完的人，新年第一天又能把智能体任务排上队。

随重置一起晒出的是 2026 年成绩单：Antigravity 在 45 周里发了 318 个版本、11 次模型发布，其中命令行工具 125 个、应用 64 个、IDE 扩展 68 个、IDE 本体 27 个、SDK 22 个；移动应用安卓下载量刚过 100 万。12 月 27 日那期我们写它能一键部署应用时，文档还只对付费档开放；这次卖点换成了节奏本身——发得快、额度给得勤。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“2027 年会让 2026 年显得慢。”
@pin x=56 y=28 w=44 r=1.5 z=2 kind=image
![谷歌 Antigravity 官方文档「部署与托管应用」页面截图](assets/antigravity-docs-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ 资料图：Antigravity 官方文档截图（2026 年 12 月）。图片来源：[Poixe AI 12 月 27 日报道配图](https://poixeai.github.io/blog/posts/en/antigravity-deploy-apps-cloud-run/)，原图 980×430。重置公告见 [X @_mohansolo](https://x.com/_mohansolo)。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**55 毫秒**　Optimus 出一个动作的间隔（自述）
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**30+ 人**　Neuralink 植入者（公司自述）
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**318 个**　Antigravity 2026 年版本数
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**重置只是把已用计数清回去，套餐上限本身不变，也不保证以后还有；Google 没有公布各档位具体回了多少、覆盖哪些模型、有效期多久，实际以自己账户的用量页为准。318 个版本与 100 万下载是公司口径。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
没人遥控，先踢一场球
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
从 1 个人到 30 多个人
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
额度清零，新年重来
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
身体、脑子、工具，各挪一格。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[Techtember 1 月 1 日 Optimus Gen 3 报道](https://techtember.news/article/tesla-shows-optimus-gen-3-humanoid-robots-playing-soccer-carrying-sofa-december-31/)；[The AI Insider 1 月 2 日 Optimus 自主性报道](https://theaiinsider.tech/2027/01/02/tesla-shows-optimus-gen-3-playing-soccer-says-robots-operate-autonomously/)；[TeslaNorth 1 月 1 日 DJ Seo 新年信报道](https://teslanorth.com/2027/01/01/dj-seo-neuralink-30-participants-labs-2027/)；[AllMusk 1 月 1 日 Neuralink 年度回顾报道](https://allmusk.com/news/2027-01-01-neuralink-2026-year-in-review-video/)；[120Hertz 1 月 1 日 Antigravity 重置报道](https://120hertz.com/google-antigravity-2027-gemini-quota-reset-318-releases-2026-recap-mobile-app-1-million/)。三张图来源、尺寸已注于图注，其中 Antigravity 一图为 2026 年 12 月资料图；Optimus 自主性、Neuralink 人数与安全性、重置具体额度，均已在正文标明未定。
:::
