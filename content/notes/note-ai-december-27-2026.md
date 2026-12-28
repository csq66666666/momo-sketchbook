+++
title = "12 月 27 日 AI 大事：HBM4E 提前量产，比亚迪给 300 万辆车开城市领航，英伟达要做模型还要租芯片"
summary = "SK 海力士 12 月 27 日在首尔宣布 HBM4E 开发完成、提前量产，先上 8 层 32GB，引脚速率超 16Gbps，但首批是给客户做资格认证的量产级单元；比亚迪当晚在合肥发布天神之眼 C 城市领航视觉版，覆盖超 300 万用户、分三批推送、软件终身免费；黄仁勋在圣诞前播出的播客里把话说满：英伟达要做前沿 AI 模型公司，有疑问的芯片不再卖、改成租。"
date = 2026-12-28
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 27 日 · 第 15 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
昨晚写的是分数、部署和额度，今天三件换了个层面：内存先量产，智驾进存量车，卖芯片的人要下场做模型。一件管算力的胃口，一件管三百万辆已经卖出去的车，一件管谁还愿意只当供应商。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![比亚迪智能化发布会大屏：天神之眼 C 城市领航（视觉版）重磅发布](assets/byd-gods-eye-c-2026.webp)
@pin x=56 y=52 w=44 r=-1 z=3 kind=caption
▲ 12 月 27 日晚比亚迪合肥智能化发布会现场大屏。图片来源：[ITBEAR 12 月 27 日报道配图](https://m.itbear.com.cn/html/2026-12/1645667.html)，原图 3424×1918，此处等比缩小。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
15
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 27 日**　SK 海力士首尔官宣：HBM4E 开发完成，8 层 32GB 提前量产。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 27 日晚**　比亚迪合肥发布会：天神之眼 C 城市领航覆盖超 300 万用户。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 27 日见报**　黄仁勋播客原话发酵：做前沿模型，有疑问的芯片改租不卖。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 8 层先上：HBM4E 提前量产，首批先过客户关
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
北京时间 12 月 27 日，SK 海力士在首尔宣布：下一代 AI 高带宽内存 HBM4E 开发完成，正式启动量产，而且比原计划提前。先量产的不是 6 月就开始送样的 12 层 48GB，而是 8 层 32GB——八颗 32Gb DRAM 裸片垂直堆叠。公司给的数字是引脚速率超过 16Gbps、能效比上一代 HBM4 提升 20% 以上；裸片用第六代 10 纳米级 1c 制程，底下垫 12 纳米基底裸片，封装沿用自家的 Advanced MR-MUF。

为什么先上矮的那款？公司的说法是客户需求变了：AI 算法越来越省内存，单颗加速器更想要更多颗内存立方、而不是把每一颗堆得更高，8 层 32GB 正好对上这个胃口。HBM 是 AI 芯片的「粮仓」，粮仓先备好货，2027 年旗舰加速器的排期才有得谈。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“量产了，先给客户验货。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![SK 海力士 HBM4E 产品图：金色裸片与黑色封装模块](assets/hbm4e-sk-hynix-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ 资料图：SK 海力士 HBM4E 产品图（6 月送样期官方图，非 8 层量产实物特写）。图片来源：[AppStory 报道配图](https://news.appstory.co.kr/daily19241)，原图 800×470。
@pin x=2 y=88 w=96 r=-.8 z=3 kind=note
**说清边界：**「提前量产」的宾语是资格认证——官方原话是向多家全球客户提供量产级单元做认证和系统优化，没公布客户名单、出货量、价格和大批量供货日期；16Gbps 与能效提升 20% 是公司自报数字，新闻稿自己注明未经独立验证。路透社引 Omdia 分析师的判断是：现阶段更像商业样品，真正放量要看下一代加速器的时点。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 300 万辆存量车：比亚迪把城市领航免费推下去
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 27 日晚，比亚迪在合肥赛车场开智能化发布会，头条是天神之眼 C 城市领航（视觉版）正式发布、当天开始分批推送，覆盖超过 300 万名天神之眼 C 用户，公司称这是史上最大规模的一次智驾 OTA，并承诺软件与功能终身免费。首批 12 月 27 日开启（方程豹钛 7、汉、宋 Pro、海豚、海狮 06 等），第二批 1 月底，第三批 2 月底。纯视觉方案，不再依赖先记一条路线，能在城市道路用、支持 P 档启动。

背后的模型也换了：自研两年的 BAS 6.0，核心是 MoE 架构的 B6 基座模型——云端给 A/B 平台训 30B 教师模型、给 C 平台训 7B，再量化部署到车端，按任务只调用需要的「专家」，省下车端算力。比亚迪称搭载辅助驾驶的车辆已超 441 万辆，每天产生超 2.7 亿公里数据；交付前有 500 名资深路测工程师在全国百余城市跑了超 350 万公里。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
卖出去的车，还能变聪明。
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=text
为什么重要：智驾的比拼从「谁先发布」变成了「谁能把用户已买的车持续变好」。300 万辆平价车一次性拿到城市领航，等于把高阶智驾的门槛从选装表里挪走——对手要跟的不是一场发布会，是一支已经在路上的车队和它每天回流的数据。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**「终身免费」不等于「终身兜底」——天神之眼 C 只有智能泊车终身兜底，城市领航兜底仍只属于 A/B 平台；这仍是辅助驾驶，不是 L3。面向消费者的 L3，比亚迪把时间说到了 2028 年，卡点在法规、公告上牌与保险配套，那是预估、不是已获批。441 万辆与 2.7 亿公里为公司口径，未经第三方核对。
@pin x=54 y=66 w=46 r=-1 z=3 kind=number
300万+
:::

::: canvas 1240
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 卖铲子的人下场：英伟达要做前沿模型，芯片改租
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
这件的原话出自圣诞前播出的 No Priors 播客，12 月 27 日被多家媒体集中报道。黄仁勋在节目里说：「英伟达要成为一家前沿 AI 模型公司。」他的盘算是分工：英伟达训一个接近前沿的开放基座模型，Perplexity、Mistral、Cognition 等伙伴再用自己的专长微调和强化学习，在专门任务上反超通用大模型。他承认语言模型是英伟达唯一还没领先的领域，下一代 Nemotron 4 会「非常接近前沿」，但不指望在通用能力上打过 OpenAI、Anthropic、谷歌——也不需要。现成的例子是本月 Mistral 与 Nemotron 团队联合预训练的 Mistral 5 Flash 开放权重预览，4220 亿参数。

另一半话更硬：用途有疑问的芯片，英伟达打算保留所有权、全生命周期监控，「与其说是卖产品，不如说我们本质上是在租产品」，顺带把一次性收入变成经常性收入；最受信任的伙伴仍可买断。背景是华盛顿的压力——本月美国众议院 331 比 0 通过芯片出口管制打包法案，参议院此前一致通过，正等总统签署。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“本质上，我们是在租。”
@pin x=54 y=30 w=46 r=1.5 z=3 kind=image
![黄仁勋在 No Priors 播客节目中的画面](assets/huang-no-priors-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 黄仁勋在 No Priors 播客中的画面（节目 12 月下旬播出）。图片来源：[IT之家 12 月报道配图](https://www.ithome.com/1/045/993.htm)，原图 1440×806。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**32GB / 8 层**　HBM4E 先量产的规格
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**300 万+**　天神之眼 C 本次 OTA 覆盖用户
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**331 : 0**　美众议院芯片出口管制法案票数
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**这是战略表态，不是产品发布——Nemotron 4 还没发布，「非常接近前沿」要等实测；出租的租金、分账与监控细则没有官方价目表，媒体引述的分成数字来自匿名消息。英伟达下场做模型，也意味着和自己最大的客户部分竞争，伙伴买不买账，看下一代模型交货。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
粮仓先备货
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
存量车变聪明
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
卖铲子的下场
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
供应链的每一环，都在往用户那头挪。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[SK 海力士官方新闻稿（PR Newswire 转载，12 月 27 日首尔）](https://www.morningstar.com/news/pr-newswire/20261226cn26747/sk-hynix-completes-development-and-begins-mass-production-of-hbm4e)；[SiliconPost 对量产与资格认证边界的核查](https://siliconpost.tech/articles/sk-hynix-hbm4e-mass-production-8-high/)；[新浪汽车 12 月 27 日比亚迪发布会报道](https://auto.sina.cn/news/2026-12-27/detail-inkfquex5085142.d.html)；[ITBEAR 12 月 27 日天神之眼 C 升级报道](https://m.itbear.com.cn/html/2026-12/1645667.html)；[TechSpot 12 月 27 日黄仁勋播客报道](https://www.techspot.com/news/115117-nvidia-jensen-huang-company-frontier-ai-model-company.html)；[Sovereign Magazine 对播客日期与出租方案背景的梳理](https://www.sovereignmagazine.com/article/nvidia-huang-frontier-ai-models-chip-rental)。三张图均为真实照片、产品图或节目画面，来源与尺寸已注于图注；公司自报数字与预估均已在正文标明。
:::
