+++
title = "12 月 30 日 X 上 AI 大事：小米机器人一套权重干 200 多个活，Qwen 图像改 100 轮不走样，MiniCPM 边聊边干活开源"
summary = "12 月 30 日下午，小米发布通用机器人基座模型 Xiaomi-Robotics-2，官方称一套权重、无需额外微调就在没见过的环境里完成 200 多个开放任务，汽车工厂两台机器人连续 20 小时折了 3294 个料箱，开源只是「计划近期」；阿里同日发布 Qwen-Image-3.5，主打改 100 多轮不变样、一次拼 10 张参考图、原生透明底，2K 图每张 0.024 美元，但权重没有放出；昨晚 23:14，OpenBMB 在 X 宣布 MiniCPM-o 5.5 开源，35B 总参数、激活 3B，边听边看边说边调工具，权重 Apache 2.0 可商用，分数仍是自家口径。"
date = 2026-12-30
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 30 日晚 · 第 20 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
今晚三件都在往「不用重来」上使劲：机器人换个没见过的房间直接上手，图片改到第 100 轮脸和字还不漂，语音模型聊到一半被打断也不用从头听。共同点是都拿出了实测数字，也都留了一截没交代完——开源日期、独立复测、权重在不在手里。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![小米机器人训练数据拼图：几十个第一视角家庭与工厂场景](assets/xiaomi-robotics-2-2026.webp)
@pin x=56 y=55 w=44 r=-1 z=3 kind=caption
▲ Xiaomi-Robotics-2 官方页头图：机器人与人类第一视角数据拼图。图片来源：[小米机器人官方项目页](https://robotics.xiaomi.com/xiaomi-robotics-2.html)，原图 2880×1080。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
20
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 30 日下午**　小米发布 Xiaomi-Robotics-2，一套权重完成 200 多个开放任务。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 30 日 16:00 前后**　阿里 Qwen-Image-3.5 上线，改 100 多轮、拼 10 张参考图、原生透明底。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 29 日 23:14**　OpenBMB 在 X 宣布 MiniCPM-o 5.5 开源，权重 Apache 2.0。
:::

::: canvas 1420
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 一套权重进陌生房间：小米机器人干 200 多个活
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
12 月 30 日下午，小米正式发布新一代通用机器人基座模型 Xiaomi-Robotics-2，雷军随后发文称这是「国内首个实现开放场景开箱即用的具身模型」。官方口径是：一个模型、一套权重、不做额外微调，在训练中没见过的环境里只听自然语言指令，完成了 200 多个开放任务，覆盖柔性物体操作、铰链机构开合、工具使用与精细操作——从 3D 打印机里取物、推小车、开水龙头、给人梳头，到用热水壶、拖地、取快递。小米还挑了 48 项开放任务做定量评测，平均任务进度 78.1%、成功率 54.2%。

长时作业给了两个具体数：小米汽车超级工厂拆料箱工位上，两台机器人连续 20 小时不间断自主作业，累计折叠 3294 个料箱；家庭里机器人自主收衣、入洗、取出、逐件折叠或悬挂再收进衣柜，全程超过 25 分钟无人干预。仿真榜 RoboCasa365 上它以 69.2% 平均成功率排 Non-agentic 组第一，比上一代高 11.8 个百分点（榜单截至 12 月 25 日）。训练数据来自 20 多种机器人硬件配置，加上人类第一视角与 UMI 无本体数据；视觉语言模型理解指令和画面，扩散 Transformer 生成连续动作。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“从能演示，走向真干活。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![小米机器人训练数据拼图](assets/xiaomi-robotics-2-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ 官方项目页头图，拼的是训练数据里的第一视角场景。图片来源：[小米机器人官方项目页](https://robotics.xiaomi.com/xiaomi-robotics-2.html)，原图 2880×1080。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**200 多个任务、3294 个料箱、69.2% 都是小米官方实测与自选榜单口径，第三方复测还没出现；48 项定量任务成功率 54.2%，离「件件都成」还有距离。开源目前只是雷军说的「计划于近期全面开源」并提供 API，权重和代码今天还拿不到，日期与许可证未公布。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 改到第 100 轮还不走样：Qwen-Image-3.5
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 30 日，阿里 Qwen 团队发布图像生成与编辑统一模型 Qwen-Image-3.5，已在 QwenCloud 与阿里云百炼上线网页体验和 API。它主打的不是一次出图多惊艳，而是反复改不崩：官方演示里，一封手写信逐字写了 158 轮，开头的「亲爱的」笔迹没移位；蒙娜丽莎换了 500 套衣服和场景，脸、表情和交叠的双手保持不动。官方说法是改动被限制在指定区域，其余像素保持一致，连续编辑超过 100 轮仍稳定。

另外三项也都对着真实设计流程：一次最多拼 10 张参考图——人物、服装、产品、场景分开给，模型对齐比例、透视和光线合成一张；原生输出带透明通道的 RGBA 图片，玻璃、毛发、发光特效这类半透明边缘不用事后抠图，也能把照片里的主体直接提取成透明素材；图内文字支持几十种语言，Agent 模式还能联网查场景需要的真实细节。价格按张算：输入图每张 0.008 美元，输出 1K 每张 0.012 美元、2K 每张 0.024 美元。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“第 100 次修改，脸还在原地。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Qwen-Image-3.5 官方演示：五只狗各戴一顶参考图里的派对帽合影](assets/qwen-image-35-dogs-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 官方演示合成图：5 只狗加 5 顶派对帽共 10 张参考图拼成一张合影。图片来源：[Qwen-Image-3.5 官方演示图（经 XiaoHu.AI 转载）](https://xiaohu.ai/en/article/qwen-image-3-5/)，原图 1100×732；此图为模型生成结果，非真实照片。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**「100 轮不走样」来自官方自选演示，独立测试在发布当天还没出现，真实照片长链编辑的漂移程度要等外人实测。权重没有放出——发布当天在 Hugging Face 与 ModelScope 都找不到 3.5 的仓库，只能走托管 API，图片要经过阿里云。透明输出与一致性编辑两个开关还不能同时开，抠透明素材得单独走一轮。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
100
:::

::: canvas 1420
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 边聊边干活：MiniCPM-o 5.5 权重开源
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
北京时间 12 月 29 日 23:14，OpenBMB 在 X 上发帖：「MiniCPM-o 5.5 is now open source。」这是面壁智能与清华 THUNLP 的全双工全模态模型，12 月 23 日先上了 API，六天后把权重、代码和部署指南一起放出来，Apache 2.0 许可证，可商用，Hugging Face 与 ModelScope 都能下，还有 GGUF、AWQ、GPTQ 量化版。

它和普通语音助手的区别在时间线：35B 总参数、每次激活约 3B 的 MoE 架构，持续接收实时视频和音频的同时说话、思考、调用工具，用户中途插话改主意，下一秒就能接上，不用等一轮说完再重来。官方称这是「全球首个原生全双工全模态智能体模型」。自报分数：实时视听理解 Omni-StreamingEval 76.6 分（豆包 61.5），全双工语音 FDB v1.5 86.4 分（GPT-Live-1 为 80.1），多步调工具 FDB v3 一次做成 60%（Gemini 4 Live 为 59%）。端侧也给了数：靠 LES 2.0 调度，内存占用从 42.4 GiB 压到 7.58 GiB，官方称能在 M4 iPad 上本地实时跑。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“听、看、说、想、干，同一条时间线。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![面壁智能 Tech Day 2026 舞台：双屏 MiniCPM-o 5.5 字样](assets/minicpm-o-55-techday-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ 面壁智能 Tech Day 2026 现场，MiniCPM-o 5.5 在 12 月 23 日先以 API 亮相。图片来源：[爱范儿 12 月 30 日报道配图](https://www.ifanr.com/1705424)，原图 2560×1707。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**3294 个**　小米机器人 20 小时折的料箱
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**500 轮**　蒙娜丽莎换装演示的编辑次数
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**7.58 GiB**　MiniCPM-o 5.5 端侧内存占用自报
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**权重真放出来了，这点可查——BF16 全量约 72GB，量化版约 24GB，普通消费级显卡跑全量仍吃力，「iPad 本地跑」是官方优化路径的自报结果。76.6、86.4 这些分数和「全球首个」都是面壁自家口径，独立复测尚未出现；爱范儿的实测是演示场景体验，不等于基准复现。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
机器人进陌生房间
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
图片改 100 轮不漂
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
边聊边干活开源了
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
不用重来，是今晚的主题。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[小米机器人官方项目页](https://robotics.xiaomi.com/xiaomi-robotics-2.html)；[IT之家 12 月 30 日小米发布报道](https://www.ithome.com/1/049/685.htm)；[IT之家 12 月 30 日雷军宣布计划开源报道](https://www.ithome.com/1/049/986.htm)；[Qwen 官方博客 Qwen-Image-3.5](https://qwen.ai/blog?id=qwen-image-3.5)；[XiaoHu.AI 12 月 30 日 Qwen-Image-3.5 解析](https://xiaohu.ai/en/article/qwen-image-3-5/)；[OpenBMB GitHub 仓库](https://github.com/OpenBMB/MiniCPM-o)；[爱范儿 12 月 30 日 MiniCPM-o 5.5 实测](https://www.ifanr.com/1705424)。三张图来源、尺寸已注于图注，其中 Qwen 一图为官方演示的模型生成结果，已如实标注；小米开源日期、Qwen 长链编辑独立实测、MiniCPM 分数复现，均已在正文标明未定。
:::
