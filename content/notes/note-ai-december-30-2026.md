+++
title = "12 月 30 日 AI 大事：Qwen 语音双榜第一还用自家芯片练，Oracle 借 157 亿美元买 OpenAI 芯片，电信 285B 模型悄悄开源"
summary = "12 月 30 日，阿里发布 Qwen-Audio-4 三款语音模型，TTS 拿下 Artificial Analysis 语音合成与声音复刻双榜第一，部分后训练在自研平头哥真武 810 芯片上完成，Live 每分钟低至 0.18 元，但权重不开放；同日路透转述 The Information 报道，Oracle 安排向博通借入最高 157 亿美元购买 OpenAI 自研 Jalapeño 芯片再租回 OpenAI，两家公司文件里确有同额贷款、却都没点名对方，截至 11 月 30 日一分未提；中国电信同日把 285B 参数 Xing4.1-Flash 权重以 Apache 2.0 放上 Hugging Face，模型卡称用 8192 张昇腾 910C 训练，跑分多为自测。"
date = 2026-12-31
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 30 日 · 第 21 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
昨天的三件，一件把语音模型和自家芯片绑在了一起，一件把芯片买卖做成了借贷，一件把 285B 权重悄悄放上了网。共同点是数字都很大，边界也都得看清：榜单第一不等于权重开放，157 亿是授信上限不是已花的钱，开源了也不等于跑得起。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![Qwen-Audio-4-TTS 登顶 Artificial Analysis 全球语音合成榜的图表](assets/qwen-audio-4-chart-2026.webp)
@pin x=56 y=55 w=44 r=-1 z=3 kind=caption
▲ Qwen-Audio-4-TTS 登顶 Artificial Analysis 全球语音合成榜。图片来源：[IT之家 12 月 30 日报道配图](https://www.ithome.com/1/049/674.htm)，原图 1269×445。
@pin x=0 y=52 w=30 r=2 z=1 kind=number
21
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 30 日**　阿里发布 Qwen-Audio-4，TTS 拿下语音合成、声音复刻双榜第一。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 30 日**　路透转述报道：Oracle 向博通借最高 157 亿美元买 OpenAI 的 Jalapeño 芯片。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 30 日**　中国电信 Xing4.1-Flash 权重上 Hugging Face，Apache 2.0，8192 张昇腾训练。
:::

::: canvas 1420
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 声音登顶，芯片是自家的：Qwen-Audio-4
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
12 月 30 日，阿里发布新一代语音模型 Qwen-Audio-4 系列，三款一起上：实时交互 Live、语音合成 TTS、语音识别 ASR。TTS 在 Artificial Analysis 语音榜上拿下语音合成与声音复刻两项全球第一，支持 138 种语言、24 种方言；官方自报在 DRAMA-Eval 多角色演绎评测中中文字符错误率 2.16%、英文词错误率 3.69%，为参评最低。Live 是原生全双工模型，边听边说、边聊边执行任务，官方称在 FDB 全双工评测六项指标中五项第一，超过 GPT-Live-1.2 与 SeedDuplex；ASR 识别语种扩到 153 种，16 个重点语种平均错误率较上代下降 42.2%，还能结合屏幕上的 PPT 纠正专业术语。三款都走千问 AI 平台 API，Live 每分钟低至 0.18 元。

更值得记的是训练细节：三款模型的部分后训练在阿里自研的平头哥真武 810 芯片上完成，语言模型与声学模型联合训练，单卡每小时处理 465 万 token 和 60 小时语音。阿里自己的说法是「初步实现了向国产算力平台的迁移」——国产芯片这次进的是训练环节，不只是推理。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“第一名是声音，底气是芯片。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![Qwen-Audio-4-TTS 登顶 Artificial Analysis 全球语音合成榜的图表](assets/qwen-audio-4-chart-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ Artificial Analysis 语音合成榜，Qwen-Audio-4-TTS 居首。图片来源：[IT之家 12 月 30 日报道配图](https://www.ithome.com/1/049/674.htm)，原图 1269×445。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**双榜第一是 Artificial Analysis 盲测榜单结果，可以查；但领先幅度不大，合成榜上与上一代同门模型的差距只有几分。138 种语言、42.2%、五项第一都是阿里发布口径。权重没有开放，只能走 API；真武 810 承担了多大比例的训练算力，阿里没有公布，「部分后训练」不要读成「全程国产芯片训练」。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 卖芯片的借钱给买芯片的：157 亿美元
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 30 日，路透转述 The Information 前一天的报道：Oracle 已安排向博通借入最高 157 亿美元，用来购买 OpenAI 自行设计、与博通共同开发的推理芯片 Jalapeño，Oracle 拥有芯片，再把算力租回给 OpenAI。这是 OpenAI 自研芯片的第一笔此类融资安排。结构很绕：博通既是芯片的共同开发者和卖方，又是买方的贷款人；Oracle 出面持有硬件；OpenAI 最后按租算力的方式用上自己设计的芯片。

文件层面能核对的部分是：Oracle 本月提交的季度报告里披露了一笔来自未具名供应商、最高 157 亿美元的担保延迟提款贷款，固定利率 5.5%，可提款至 2029 年 3 月 29 日，每笔提款五年还清；博通的年报里也有一笔同额、同类条款、借给未具名客户买 AI 设备的贷款。两份文件的时间、金额、条款对得上，但谁都没写对方名字——「博通借给 Oracle 买 Jalapeño」这一步，是 The Information 引述知情人士的报道，路透明确说未能独立核实，三家公司当时均未回应。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“芯片还没到，账先绕了一圈。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Oracle 总部建筑与标志](assets/oracle-hq-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 资料图：Oracle 总部。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Oracle_headquarters.jpg)，摄影 Peter Kaminski，原图 2048×1536。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**157 亿美元是授信上限，不是已借的钱——Oracle 文件写明截至 11 月 30 日一分未提，博通一侧截至 11 月 1 日同样未提。买多少颗芯片、何时交付、OpenAI 租算力的价格，都没公布。此前还有报道把贷款方写成英伟达，与这次的博通说法冲突，最终以哪家确认为准。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
157
:::

::: canvas 1420
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 没有发布会：电信 285B 权重直接上网
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
12 月 30 日，中国电信人工智能科技没有开发布会，直接在 Hugging Face 的 XingChen-AGI 组织下放出了 Xing4.1-Flash 的权重，仓库当天白天逐步补齐模型卡。它是面向智能体编程与长程 Agent 任务的稀疏 MoE 模型：总参数 285B、每 token 激活 17B、原生 1M 上下文，权重 Apache 2.0 许可，可商用。仓库文件共约 572GB，提供从 MindSpore 原生格式转换的 PyTorch safetensors，可用 Transformers、SGLang、vLLM 加载，模型卡写明在 Codex、Claude Code 等多个 Agent 框架下做过适配测试。

真正的新闻在训练硬件：模型卡称它用 8192 张华为昇腾 910C 芯片加国产 MindSpore 框架训练，架构针对昇腾「矩阵算力强、向量算力受限」做了软硬件协同设计——45 层矮胖布局，超节点内分片、超节点间复制。也就是说，这不是把别家模型搬到国产卡上跑，而是从结构上按国产芯片的脾气长的。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“权重免费，机柜自备。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![Hugging Face 上 Xing4.1-Flash 模型卡截图：285B 总参、8192 张昇腾 910C 训练](assets/xing41-flash-card-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ Xing4.1-Flash 在 Hugging Face 的模型卡。图片来源：[Poixe AI 12 月 30 日报道所附模型卡截图](https://poixeai.github.io/blog/posts/zh/xing4-1-flash-open-weights/)，原图 1280×900。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**0.18 元/分钟**　Qwen-Audio-4-Live 的 API 起价
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**5.5%**　Oracle 那笔供应商贷款的固定利率
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**572GB**　Xing4.1-Flash 仓库权重体积
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**权重真放出来了、Apache 2.0，这两点可查；但 BF16 全量约需 8 张 80GB 加速卡才装得下，是数据中心模型，不是笔记本模型，官方也没有附带托管 API 价格。模型卡评测表里只有带标记的几行引自 Artificial Analysis，其余如 SWE-Bench ProMax 65.6 分是内部自测，独立复现还没出现。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
声音第一，芯片自家
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
借钱买自家设计的芯片
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
285B 悄悄开源了
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
数字越大，边界越要看清。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[IT之家 12 月 30 日 Qwen-Audio-4 发布报道](https://www.ithome.com/1/049/674.htm)；[IT之家 12 月 30 日真武 810 报道](https://www.ithome.com/1/049/656.htm)；[路透经 Hindu BusinessLine 12 月 30 日 Oracle 借款报道](https://www.thehindubusinessline.com/info-tech/oracle-borrowing-up-to-16-billion-to-buy-openais-jalapeno-chips/article71871244.ece)；[Poixe AI 12 月 30 日 Xing4.1-Flash 模型卡解析](https://poixeai.github.io/blog/posts/zh/xing4-1-flash-open-weights/)。三张图来源、尺寸已注于图注；Qwen 训练算力占比、157 亿美元贷款的当事方确认、Xing4.1-Flash 跑分复现，均已在正文标明未定。
:::
