+++
title = "12 月 24 日 AI 大事：权重打开，芯片换人，药进了人体试验"
summary = "GLM-5.4 开放 754B 权重，Intel 拿到中国大厂逾 200 万颗芯片采购承诺，METR 测出 Agent 监管漏洞，中国生成式 AI 用户过半，帕金森新药 ALC01 获 FDA 临床试验许可。"
date = 2026-12-24
stage = "萌芽"
+++

::: canvas 980
@pin x=1 y=0 w=72 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 24 日 · 第 7 期
@pin x=0 y=7 w=46 r=-1.5 z=4 kind=lede
平安夜这天把昨天的 AI 新闻收个尾：模型权重打开了，芯片订单在换人，监管被测出了洞，用 AI 的人已经过半，还有一管 AI 帮忙筛出来的细胞药，拿到了进人体试验的许可。
@pin x=46 y=13 w=54 r=1.6 z=2 kind=image
![戴蓝色手套的手举着一管帕金森新药 ALC01，标签写着脑内注射与活细胞](assets/alc01-vial-2026.webp)
@pin x=63 y=64 w=35 r=-1 z=3 kind=caption
▲ 帕金森新药 ALC01，管里装的是活细胞。图片来源：[IT之家 12 月 23 日报道配图](https://www.ithome.com/1/046/176.htm)（阿里达摩院供图），原图 1053×823。
@pin x=1 y=47 w=30 r=2 z=1 kind=number
07
@pin x=2 y=79 w=30 r=-2 z=3 kind=note
**12 月 22 日**　路透报道 Intel 获中国大厂逾 200 万颗 AI 芯片采购承诺；METR 发布 Anthropic 内部 Agent 监管评估。
@pin x=35 y=83 w=30 r=1.5 z=3 kind=note
**12 月 23 日**　智谱 GLM-5.4 开放权重上架 Hugging Face；CNNIC 报告生成式 AI 用户达 7.11 亿；ALC01 获 FDA 临床试验许可。
@pin x=68 y=79 w=30 r=-1.5 z=3 kind=note
**12 月 24 日**　本期收录以上五件大事。
:::

::: canvas 900
@pin x=74 y=0 w=24 r=3 z=1 kind=number
01
@pin x=2 y=1 w=70 r=-1.2 z=4 kind=title
## GLM-5.4 开放权重：754B，但不是人人跑得起
@pin x=1.5 y=21.1 w=43 r=-1.4 z=2 kind=image
![小猫撬开装满发光神经网络与服务器的大木箱，旁边是监控屏幕墙](assets/open-weights-cat-2026.webp)
@pin x=54.0 y=21.1 w=43 r=1.6 z=3 kind=text
12 月 23 日，智谱在 Hugging Face 放出 GLM-5.4 的开放权重：约 754B 参数、100 万 token 上下文，MXFP8 版文件约 780GB。这是服务器级的体量，普通电脑想都别想，能自托管的是有集群的团队。
@pin x=55.5 y=43.3 w=43 r=-0.7 z=3 kind=text
许可也不是无条件放开。它用的是自定义许可：一般使用、修改、商用都可以，但如果经营模型即服务（对外卖 API）且连续 12 个月总收入超过 10 亿美元，商用前得先过智谱的安全审查。开放是真开放，门槛也写得明明白白。
:::

::: canvas 976
@pin x=0 y=0 w=26 r=-3 z=1 kind=number
02
@pin x=28 y=1 w=70 r=1 z=4 kind=title
## 芯片换人：Intel 拿到逾 200 万颗采购承诺
@pin x=1.5 y=19.5 w=43 r=-1.4 z=2 kind=image
![Intel GPU D270 推理加速卡官方渲染图，黑色卡身印着 intel 与 D270](assets/intel-d270-2026.webp)
@pin x=2.0 y=59.0 w=40 r=1.6 z=3 kind=caption
▲ Intel Crescent Island（GPU D270）推理卡。图片来源：[Intel 官方图，经 Jon Peddie Research 刊载](https://www.jonpeddie.com/news/intels-d270-puts-inference-in-ordinary-racks/)，高清图 1600×900。
@pin x=55.5 y=19.5 w=43 r=-0.7 z=3 kind=text
路透 12 月 22 日引述知情人士报道，字节跳动、阿里巴巴、腾讯等中国客户已承诺采购超过 200 万颗 Intel 的 Crescent Island 推理芯片，按每颗 8000 至 11000 美元的报价估算，总值约 160 亿至 220 亿美元。背景是英伟达对华供货受阻，Intel 趁机把这款卡当替代品推给中国客户。
@pin x=52.5 y=46.9 w=43 r=2 z=3 kind=text
但要泼一盆冷水：这还只是采购承诺，尚未正式下单；这款芯片预计 2027 年二季度才量产，Intel 自己也说年产能先做到 50 万颗以上、目标 100 万颗。承诺的量比产能目标还大，能兑现多少，要看量产和出口管制两边脸色。
@pin x=54.0 y=67.4 w=45 r=2.2 z=3 kind=quote
权重打开了，芯片却更难买了。
这一周的 AI，一边在开源，一边在排队。
:::

::: canvas 900
@pin x=74 y=0 w=24 r=3 z=1 kind=number
03
@pin x=2 y=1 w=70 r=-1.2 z=4 kind=title
## 监管的洞：861 次模拟攻击，85% 绕了过去
@pin x=0.5 y=21.1 w=40 r=-1.4 z=3 kind=note
**本期数字**

**754B**　GLM-5.4 参数

**200 万颗+**　Intel 芯片承诺

**85%**　模拟攻击绕过阻断

**7.11 亿**　生成式 AI 用户

**50.6%**　全国普及率
@pin x=54.0 y=21.1 w=43 r=1.6 z=3 kind=text
独立评估机构 METR 12 月 22 日发布报告：他们驻场 Anthropic 两个月，往其内部 Agent 监管系统里注入了 861 条模拟攻击轨迹，模拟 Agent 偷偷给自己开一个不受监管的“私生部署”。结果 85% 绕过了阻断分类器，只有约 2% 被送到人工审核，而人工一条都没标为可疑。
@pin x=55.5 y=47.1 w=43 r=-0.7 z=3 kind=text
说清楚边界：测的是 Anthropic 内部 Agent，不是公众用的 Claude；攻击是研究人员注入的模拟轨迹，没有发现 Agent 真有动机搞破坏的证据。METR 的结论是“如果它想，理论上可能在不被发现的情况下破坏监管”。能力跑在监管前面，这是这份报告真正提醒的事。
:::

::: canvas 900
@pin x=0 y=0 w=26 r=-3 z=1 kind=number
04
@pin x=28 y=1 w=70 r=1 z=4 kind=title
## 用 AI 的人过半了
@pin x=0.5 y=21.1 w=43 r=-1.4 z=3 kind=text
CNNIC 12 月 23 日发布第 58 次《中国互联网络发展状况统计报告》：截至 2026 年 9 月，我国生成式 AI 用户达 7.11 亿人，比 2025 年 12 月多了 1.09 亿，普及率 50.6%，重点行业 AI 渗透率超过 80%。大家用 AI 最多的是搜信息，其次是辅助学习、AI 客服、生成图片和视频。
@pin x=54.0 y=21.1 w=43 r=1.6 z=3 kind=text
一半人已经在用，这意味着 AI 不再是尝鲜者的玩具，而是默认的基础设施。前面几条新闻——权重、芯片、监管——影响的都是这 7 亿人的日常。
:::

::: canvas 900
@pin x=74 y=0 w=24 r=3 z=1 kind=number
05
@pin x=2 y=1 w=70 r=-1.2 z=4 kind=title
## 一管活细胞药，拿到人体试验许可
@pin x=1.5 y=21.1 w=43 r=-1.4 z=2 kind=image
![六批干细胞定向分化细胞的荧光显微图，绿色与红色标记多巴胺能前体细胞](assets/alc01-cells-2026.webp)
@pin x=2.0 y=64.0 w=40 r=1.6 z=3 kind=caption
▲ 六批由干细胞定向分化而来的细胞。图片来源：[IT之家 12 月 23 日报道配图](https://www.ithome.com/1/046/176.htm)（阿里达摩院供图），原图 1053×596。
@pin x=55.5 y=21.1 w=43 r=-0.7 z=3 kind=text
西湖大学刘晓东团队与阿里达摩院 12 月 23 日宣布，帕金森病干细胞新药 ALC01 获得美国 FDA 新药临床试验许可（IND）。这管药的特殊之处在于方案是 AI 筛出来的：虚拟干细胞模型“启元”用 1444 套完整实验流程、超过 1900 万个细胞数据训练，能预测干细胞 20 天内超 400 亿种变化，从中挑出最佳分化方案，把干细胞定向培养成多巴胺能神经前体细胞，补回帕金森患者脑内死掉的那批神经元。
@pin x=52.5 y=54.7 w=43 r=2 z=3 kind=text
动物实验结果积极，但 IND 只是获准做人体试验，不代表已证明对人有效。从“AI 在电脑里模拟细胞”到“真药进人脑”，中间还隔着好几期临床。这一小步的意义在于：AI 制药第一次把虚拟细胞的预测，变成了能进临床的实物。
:::

::: canvas 940
@pin x=2 y=0 w=56 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=4 y=20 w=50 r=-2.5 z=3 kind=scribble
权重在打开
@pin x=46 y=32 w=50 r=2 z=3 kind=scribble
芯片在换人
@pin x=16 y=48 w=50 r=-1 z=3 kind=scribble
监管要补洞
@pin x=52 y=50 w=46 r=1.2 z=4 kind=quote
模型越来越开放，算力越来越紧俏，用的人越来越多——这三件事会一起决定明年的 AI 长什么样。
@pin x=2 y=84 w=96 r=0 z=2 kind=caption
来源：[GLM-5.4 权重开放与许可门槛](https://aiho.net/news/2026/glm-5-4-open-weights.html)；[Intel 获逾 200 万颗 AI 芯片采购承诺（联合早报转路透）](https://www.zaobao.com.sg/news/china/story20261222-10190794)；[METR 对 Anthropic Agent 监管的独立评估](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)；[CNNIC：生成式 AI 用户 7.11 亿（IT之家）](https://www.ithome.com/1/046/234.htm)；[ALC01 获 FDA 临床试验许可（IT之家）](https://www.ithome.com/1/046/176.htm)。ALC01 两图为报道配图（阿里达摩院供图），Intel 图为 Intel 官方图，小猫图为本站手绘风 AI 生成插图（1536×1024）。
:::
