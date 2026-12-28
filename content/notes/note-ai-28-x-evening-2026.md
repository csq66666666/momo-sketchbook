+++
title = "12 月 28 日 X 上 AI 大事：2478 页宣称证完 BSD，Gemini 被禁止破密码，芯片法案不签也成法"
summary = "OpenAI 在 X 宣布数学仓库更新：8 份手稿共 2478 页，宣称证明 BSD 猜想完整公式，但外部独立验证还没完成；谷歌 DeepMind 给 Gemini Carbon 和 Neon 加上密码分析护栏，防御性后量子迁移仍允许；上一期还在等签署的芯片出口管制法案有了新进展，特朗普说不签也不否决，预计 1 月 2 日无签名正式成法（AP 以 1 月 1 日为成法日）。"
date = 2026-12-28
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 28 日晚 · 第 16 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
今晚三件都卡在「宣称」和「生效」之间：一份 2478 页的证明等外部人验算，一道护栏先把模型的手按住，一部法案没人签字却照样要成法。能力跑在前面，确认和约束在后面追。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![谷歌数据中心日落航拍：长条机房与冷却设备](assets/gemini-datacenter-2026.webp)
@pin x=56 y=55 w=44 r=-1 z=3 kind=caption
▲ 资料图：谷歌位于爱荷华州 Council Bluffs 的数据中心日落航拍。图片来源：[TalkAndroid 12 月 27 日报道配图](https://www.talkandroid.com/545093-gemini-cryptanalysis-safeguards-carbon-neon/)，摄影 Chad Davis，经 Wikimedia Commons，CC BY 2.0，原图 1280×720。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
16
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 27 日 15:10**　Dan Roberts 在 X 宣布 OpenAI 数学仓库更新，8 份手稿共 2478 页。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 27 日 22:50**　DeepMind 官宣：Gemini Carbon、Neon 开始上线密码分析护栏。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 27 日**　特朗普称芯片法案不签也不否决，预计 1 月 2 日无签名成法。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 2478 页宣称证完 BSD：先别急着发奖
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
北京时间 12 月 27 日 15:10，OpenAI 的 Dan Roberts 在 X 上只说了一句「我们给数学仓库做了一次迟到的圣诞更新」；约一小时四十分钟后，总裁 Greg Brockman 引用转发并把话说满：这是「BSD 猜想完整公式的证明」。仓库里新增的是 8 份落款 12 月 25 日的手稿，共 2478 页，作者只写 OpenAI，仓库说明称由一个未公开的内部模型产出。

宣称的范围比 12 月 19 日那次更大：不只椭圆曲线在有理数上的秩，还包括首项系数的精确公式，并推广到任意数域上的阿贝尔簇。BSD 是千禧年难题之一，弱形式问 L 函数在 s=1 处消失的次数是否等于有理点的秩，强形式还要把第一个非零系数算到底。这次补的正是系数那一半。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“迟到的圣诞更新。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![BSD 手稿证明结构图：代数侧与解析侧在合成算术复形处相等](assets/bsd-proof-diagram-2026.webp)
@pin x=54 y=52 w=46 r=-1 z=3 kind=caption
▲ 手稿中的证明结构图：左边代数侧、右边解析侧，中间用合成算术复形接上。图片来源：[Huuush 12 月 28 日核查报道所引手稿图](https://huuush.com/en/blog/development-automation/openai-strong-bsd-conjecture-proof-lean-verification)，原图 1846×647。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**这是宣称，不是已确认的证明。手稿随附 11 个 Lean Comparator 命题，外部独立复核已在进行、暂无失败但主定理未检完，也没有数学家公开表示读完并确认无误；仓库自己把这批材料称作「原始研究数据，而非打磨过的学术论文」。全局解析延拓与函数方程在一般情形下仍开放。Lean 能验逻辑步步成立，验不了形式化命题是否就是数学家理解的那个 BSD——那一步还得人来读。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## Gemini 被禁止破密码：防御的活照干
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
北京时间 12 月 27 日 22:50，谷歌 DeepMind 发博客宣布：已开始给最新 Gemini 模型 Carbon 和 Neon 上线专用密码分析护栏，并将更新生成式 AI 禁用政策，把「用模型降低广泛使用密码学的安全性」写得更明确。护栏拦三类请求：破解广泛使用的密码方案、削弱密码学依赖的困难性假设、以影响密码学的方式缩小计算复杂性类之间的差距。

理由写得很直白：近期密码分析进展显示，一些广泛使用的方案在 AI 或量子计算机攻击者面前没原先以为的安全，AI 正在加速这件事。12 月 2 日美国 NSA、CISA 与国家网络总监办公室刚发了加速迁移后量子加密的 advisory，谷歌是继 Anthropic、OpenAI 之后第三家给自家前沿模型上这道锁的实验室。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
破锁不行，换锁可以。
@pin x=56 y=29 w=44 r=-1.5 z=3 kind=text
允许的清单同样写明：防御方仍可用 Gemini 把代码迁移到后量子密码、用密码库加固软件、做安全审查和防御运营；密码学的教学与教科书式学习、生成与检验数学证明也照常。为什么重要：这等于实验室亲口承认，模型在密码分析上强到需要专门设防——护栏本身就是能力信号。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**博客说的是「将更新」政策，没给新文本生效日期和违规处罚；护栏是「已开始滚动上线」，没说何时覆盖全部模型。谷歌承认双用途护栏偶尔会误拒，正在优化，但没公布误拒率。也要说清：这不是「Gemini 已攻破加密」，是预防性设防。
@pin x=54 y=66 w=46 r=-1 z=3 kind=number
22:50
:::

::: canvas 1240
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 不签也成法：芯片法案预计 1 月 2 日落地
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
这一件接上一期：当时芯片出口管制法案还在「等总统签署」，12 月 27 日有了重大新进展。特朗普在自己的社交平台发文，称不会签署《2026 年出口管制现代化法案》，理由是没必要、且严重损害与中国的关系；但他同时明确不否决，允许这部「被误导的立法」继续推进。总统行动期限 1 月 1 日届满，预计法案 1 月 2 日无签名正式成为法律（美联社以 1 月 1 日为成法日）——这将是他两届任期内第三部无签名成法的法案。

法案本身是国会全票推出来的：参议院 12 月 20 日一致同意，众议院次日 331 比 0。内容包括禁止向中国出售英伟达更先进的 Blackwell 芯片、特定芯片售华须事先通知国会、出口芯片须带位置验证等防转移机制、提高违规处罚。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“不签，也不拦。”
@pin x=54 y=30 w=46 r=1.5 z=3 kind=image
![美国国会大厦东立面与穹顶](assets/us-capitol-chip-law-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 美国国会大厦。图片来源：[AI Frontier Post 12 月 28 日报道配图](https://aifrontierpost.com/articles/trump-lets-ai-chip-export-bill-become-law-unsigned-dec27/)，经 Wikimedia Commons，原图 1280×720。图中无人物。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**2478 页**　BSD 手稿总页数（宣称）
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**第三家**　上密码护栏的前沿实验室
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**331 : 0**　众议院通过芯片法案票数
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**截至今晚法案尚未正式成法，1 月 1 日是宪法十日期限届满日、预计次日正式成法，AP 等媒体口径为 1 月 1 日；成法之后，位置验证怎么做、云端访问怎么管，还要等商务部细则。特朗普三天前还说会签，改口原因他没有展开；期限届满前理论上仍可否决，只是他已公开表态不会。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一晚
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
证明等验算
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
模型先上锁
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
法案不等签字
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
能力先行，确认与约束随后。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[sysnote 对 openai/math 第 387 家族与 X 宣布时间的核查](https://sysnote.net/news/openai-s-openai-math-adds-family-387-claimed-full-bsd-formula-for-abelian-variet)；[Huuush 对 Lean 外部复核进度的追踪](https://huuush.com/en/blog/development-automation/openai-strong-bsd-conjecture-proof-lean-verification)；[Google DeepMind 官方博客（12 月 27 日 22:50 北京时间）](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)；[路透社同日报道](https://www.reuters.com/legal/litigation/google-rolls-out-gemini-safeguards-curb-cryptography-risks-2026-12-27/)；[美联社经 WVLT 转载：1 月 1 日无签名成法](https://www.wvlt.tv/2026/12/27/trump-says-he-wont-sign-chips-export-control-bill-it-can-become-law-without-him/)；[AI Frontier Post 对法案分级与细则时限的梳理](https://aifrontierpost.com/articles/trump-lets-ai-chip-export-bill-become-law-unsigned-dec27/)。三张图均为真实照片或手稿原图，来源与尺寸已注于图注；BSD 为未独立验证的宣称、芯片法案尚未正式成法，均已在正文标明。
:::
