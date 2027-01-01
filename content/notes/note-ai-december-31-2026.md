+++
title = "12 月 31 日 AI 大事：2.66 万亿参数权重直接开源，腾讯混元日调用破 100 万亿，流形空间成独角兽"
summary = "12 月 31 日，美国 River AI 把 2.66 万亿参数基座模型 River-1-Base 完整权重放上 Hugging Face，每 token 只激活 52.8B、原生 1M 上下文，官方称 4 人约 60 天、用 2304 张 GB300 训完，但它是未对齐的基座模型、跑分与成本都是自家口径；腾讯总办同日发全员信，称混元 Token 调用量升至每天 100 万亿以上、WorkBuddy 成行业第一，但「第一梯队」「行业第一」都是自评；北京流形空间同日宣布超 3 亿元 A1 轮、累计融资超 10 亿元、估值超 10 亿美元，计划 2027 年一季度发 100B 级物理智能模型，估值是融资定价、模型还没发布。"
date = 2027-01-01
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 31 日 · 第 23 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
今年最后一天，三件正好是三种「大」：一个模型把 2.66 万亿参数的权重整包放出来、一家大厂说自家模型每天被调用 100 万亿次、一家成立一年的机器人公司估值过了 10 亿美元。数字都很大，能独立核对的部分照样要一截一截看。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![深圳腾讯滨海大厦双塔](assets/tencent-seafront-2026.webp)
@pin x=56 y=68 w=44 r=-1 z=3 kind=caption
▲ 资料图：深圳腾讯滨海大厦。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tencent_Seafront_Tower_in_Dec2020.jpg)，原图 892×1590，本图裁切为 892×553。
@pin x=0 y=52 w=30 r=2 z=1 kind=number
23
@pin x=0 y=80 w=31 r=-2 z=3 kind=note
**12 月 31 日**　River AI 开源 River-1-Base，2.66 万亿参数权重上 Hugging Face。
@pin x=34 y=85 w=31 r=1.5 z=3 kind=note
**12 月 31 日**　腾讯总办发全员信：混元 Token 日调用超 100 万亿。
@pin x=67 y=82 w=33 r=-1.5 z=3 kind=note
**12 月 31 日**　流形空间超 3 亿元 A1 轮，估值超 10 亿美元。
:::

::: canvas 1420
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 权重整包放出来：River-1-Base
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
12 月 31 日，美国创业公司 River AI 发布基座模型 River-1-Base，并把完整权重放上 Hugging Face。总参数 2.66 万亿，但每生成一个 token 只激活 52.8B——稀疏比约 50 倍，官方称这是公开自回归基础模型里最高的；62 层全部是 MoE、每层 1536 个专家选 16 个，原生上下文 1M token。许可证允许商用、微调、蒸馏和再分发，条件只有一个：分发的衍生模型名字里要带「River」。

官方的效率叙事很满：4 人团队约 60 天从零做完，用 2304 张英伟达 GB300、15.42 万亿 token 训完，持续 MFU 57.3%、有效运行时长 97.7%，约 138 万 GPU 小时，按他们自选的每小时 5.45 美元市价折算约 750 万美元。权重是真的、能下载，这一点可查；但整包约 4.96TiB、254 个分片，官方自己也提醒不要在单机上硬加载——开源的门槛在机柜，不在许可。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“参数 2.66 万亿，干活的只有五十分之一。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![River-1-Base 官方架构图：62 层 Latent MoE 与 Engram 条件记忆](assets/river-1-architecture-2026.svg)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ River-1-Base 官方架构图。图片来源：[River AI 发布页](https://river.ai)，矢量图 800×520。权重见 [Hugging Face](https://huggingface.co/riverai-org/River-1-Base)。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**这是基座模型，不是聊天助手——没做指令对齐，拿来对话需要自己后训练。「超过所有测过的开源模型」、57.3% MFU、750 万美元都是 River 自家口径，成本还取决于他们选的 GPU 小时单价，独立复现还没出现。官方也自曝短板：部分神经元长期休眠、闭卷常识与非英语召回弱于用更多 token 训练的对手。许可证是自创的，不是 OSI 认可的标准开源许可，商用前要读原文。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 每天一百万亿次：腾讯的信
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 31 日，腾讯总办向全体员工发出 2027 年新年全员信，由马化腾、刘炽平及全体总办署名，提出让所有核心业务站在 AI 革命最前线、开启新一轮创业。信里披露的 AI 数字只有一个硬的：混元（Hy）模型 Token 调用量跃升至每天 100T 以上，也就是单日超 100 万亿次。作个对照，国家数据局披露全国日均词元调用量 11 月底超 1200 万亿——腾讯一家约占其中一成量级，前提是两边口径可比，而信里没有交代统计口径。

其余都是定性自评：混元「正式进入国内第一梯队」，企业办公产品 WorkBuddy「成为行业第一」，小微朝全民 AI 私人助理迈进，元宝体验与留存提升。信里同时承认，世界级 AI 业务需要巨额投入、存在不确定性，可持续商业模式仍在探索——这句比排名更值得记。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“硬数字只有一个，排名都是自评。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![深圳腾讯滨海大厦双塔](assets/tencent-seafront-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 资料图：深圳腾讯滨海大厦。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tencent_Seafront_Tower_in_Dec2020.jpg)，原图 892×1590，本图裁切为 892×553。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**每天 100 万亿是全员信披露口径，没有拆分自有产品与对外 API、没有给出收入对应关系，无法与同行同口径比较。「国内第一梯队」「行业第一」没有引用第三方榜单。组织上「打破壁垒、减少层级」是要求不是已完成的变化，2027 年能不能落到产品和财报上，要等后续披露。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
100T
:::

::: canvas 1420
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 模型还没发，估值先到：流形空间
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
12 月 31 日，北京物理智能公司 Manifold AI 流形空间宣布完成超 3 亿元 A1 轮融资，新股东包括中关村科学城基金、北京市信息产业基金、北京市人工智能基金，老股东超额追加；累计融资超 10 亿元，估值超 10 亿美元。公司 2025 年成立，创始人武伟是前商汤高管、主导过商汤世界模型。路线是端云协同：System 1 做快速动作、System 2 的 PhyCoder 用代码做推理规划并直接控制机器人末端、System 3 的 WorldScape 把数十万段真实视频重建成可编辑三维场景，当强化学习的模拟训练场。

这轮钱的用途写得很具体：2027 年一季度发布 PhyCoder 2.0（超 100B 参数）和 flash 版（超 30B），发布首日适配国产芯片，模型已在训练。公司称已落地京东物流、德马科技等客户的具身项目。放在同周看，蚂蚁灵波刚拿了 60 亿元——资本在往「机器人大脑 + 模拟环境」集中，这条赛道一周内两个大额定价。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“先给模拟世界定价，再给机器人。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![流形空间端云协同架构图：System 0-2 在端侧、System 3 世界模拟器在云侧](assets/manifold-ai-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ 流形空间端云协同架构（System 0–3）。图片来源：[中关村在线 12 月 31 日报道配图](https://pad.zol.com.cn/1291/12910525.html)，原图 1265×587。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**2.66T**　River-1-Base 总参数，激活 52.8B
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**100 万亿**　混元单日 Token 调用量（全员信口径）
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**超 10 亿美元**　流形空间本轮估值
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**估值是融资定价，不是收入证明；客户落地、LIBERO 成功率超过 GPT-6 Astra 等说法均为公司自报，未经审计或独立复现。PhyCoder 2.0 还在训练、未发布，「具身 Astra」是目标不是产品。2027 年一季度能不能按时发布、国产芯片适配效果如何，是这笔钱的第一道验收题。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
2.66 万亿参数，整包开源
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
每天一百万亿次调用
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
模型还没发，估值先到
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
今年最后一天，数字都很大。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[River AI 12 月 31 日发布页](https://river.ai)；[Hugging Face River-1-Base 模型卡](https://huggingface.co/riverai-org/River-1-Base)；[界面新闻 12 月 31 日腾讯全员信报道](https://www.jiemian.com/article/15509798.html)；[中关村在线 12 月 31 日流形空间融资报道](https://pad.zol.com.cn/1291/12910525.html)。三张图来源、尺寸已注于图注；River 跑分与成本、腾讯调用口径与排名、流形空间客户与成功率的独立核实，均已在正文标明未定。
:::
