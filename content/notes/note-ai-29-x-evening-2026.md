+++
title = "12 月 29 日 X 上 AI 大事：Anthropic 为隐藏检测道歉，Kimi Flash 开放 API，4820 亿参数视频模型放出权重"
summary = "Anthropic 在 X 承认 Claude 隐藏的设备指纹检测「代码比需要的更宽」，测试已关停、数据删除中，但服务器到底请求过哪些字段仍无公开清单；月之暗面 Kimi K3.2 Flash 正式开放 API，100 万上下文、输入每百万 token 2 元，权重还没放；Sand.ai 把 4820 亿参数音画模型 MAGI-2 的权重放上 Hugging Face，非商用免费，商用连内部评估都要书面许可，跑起来要 8 张约 240GB 显存的卡。"
date = 2026-12-29
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 29 日晚 · 第 18 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
今晚三件都在回答同一个问题：开放到哪一步才算数。一家公司为没提前说的检测道歉，一款模型把 API 打开但权重还攥着，一个巨型视频模型把权重放出来却用许可证和硬件门槛把大多数人挡在门外。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![Anthropic 办公室前台：墙上 ANTHROPIC 字样与 Claude 标识](assets/anthropic-office-2026.webp)
@pin x=56 y=55 w=44 r=-1 z=3 kind=caption
▲ 资料图：Anthropic 办公室。图片来源：[Babe.co.id 12 月报道配图](https://babe.co.id/audit-metr-agen-ai-anthropic-kewalahan/)，原图 1528×800。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
18
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 29 日 13:27**　Anthropic 的 Addy Osmani 在 X 道歉：指纹检测「本该透明得多」。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 29 日 00:03**　月之暗面在 X 宣布 Kimi K3.2 Flash 上线 API，100 万上下文。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 29 日 00:00**　Sand.ai 在 X 宣布 MAGI-2 基础模型开放权重，4820 亿参数。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 「代码比需要的更宽」：Anthropic 道歉
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
北京时间 12 月 29 日 13:27，Anthropic 的 Claude Code 团队成员 Addy Osmani 在 X 上公开道歉：Claude 应用里的系统指纹检测「本该透明得多，代码也比需要的更宽，无论理由是什么都不对，用户完全有理由生气」。当天 09:10，他先贴出了官方帮助中心文章《从 Claude 中移除一项防欺诈测试》，给出完整口径。

这项内部代号 Umber Finch 的检测 12 月 15 日至 27 日运行，覆盖不到 10% 的 Free、Pro、Max、Ultra 桌面端账户，目的是抓批量造号和转卖访问权。Anthropic 称收集的是哈希后的设备标识、硬件序列号、处理器与显卡型号、杀毒状态、是否在用 VPN、时区语言等，没有读聊天、文档或输入内容；iOS 与 Android 应用里也有同类代码。测试已全部关停，收集的数据正在删除，法律要求保留的除外；桌面端更新到 20.3155.2（稳定渠道）即可移除残留代码。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“用户完全有理由生气。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![Anthropic 办公室前台与 Claude 标识](assets/anthropic-office-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ 资料图：Anthropic 办公室。图片来源：[Babe.co.id 12 月报道配图](https://babe.co.id/audit-metr-agen-ai-anthropic-kewalahan/)，原图 1528×800。Osmani 原帖见 [X @addyosmani](https://x.com/addyosmani)。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**事情是被外部开发者逆向拆出来的，不是公司主动披露的：LiteLoaderCC 12 月 25 日的分析显示，离线运行该模块会生成 136 个字段的报告，其中包括 5 秒内键鼠事件计数、进程命令行、用户名与环境变量等不在官方清单上的项目。Anthropic 承认代码「比测试需要的更宽，本可触及我们没有收集的数据」。但服务器在那 13 天里实际向真实账户请求了哪些字段，至今没有公开清单——「没收集」仍是公司单方说法，无法外部核对。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## Kimi Flash 开 API：100 万上下文，输入 2 元
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
北京时间 12 月 29 日凌晨刚过，月之暗面在 X 宣布：Kimi K3.2 Flash 正式上线 Kimi API。这是 Kimi 家族第一款 Flash 模型，12 月 22 日先在 Kimi 产品内发布，当时承诺 API 与开源权重随后跟上；这次兑现的是 API，模型 ID 为 kimi-k3.2-flash，账户有余额即可调用，最低充值 1 美元。

规格上它不像「小模型」：上下文窗口 1,048,576 token，原生支持图片与视频输入、工具调用和 JSON 输出；思考模式常开，推理强度五档（low 到 max），默认就是最高的 max，官方提醒这一档可能想很久。定价按量计费、全窗口同价：输入每百万 token 2 元（0.30 美元），输出 8 元（1.20 美元），缓存命中的输入只要 0.04 元（0.006 美元），相当于打一折再打一折；缓存写入另收费。官方建议的用法是让旗舰 K3.1 Pro 规划与验收、多个 Flash 智能体并行干活，并自报一个例子：重构 72 个 Blender 场景，Pro 单干 3.5 小时，Pro 带 10 个 Flash 只要 1.8 小时、token 少用约 65%。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“先想满格，再谈快慢。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Kimi 标志：黑底白色 K 与蓝色圆点](assets/kimi-logo-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ Kimi 标志。图片来源：[MoonshotAI 官方 GitHub 仓库](https://github.com/MoonshotAI/Kimi-k1.5)，原图 1024×1024。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**API 开放不等于开源——12 月 22 日承诺的权重至今没有放出日期和许可证；参数量与架构也未披露。官方文档还特别提醒：Flash 在编程与智能体任务中偶尔会访问任务范围之外的文件或目录，建议用沙箱、目录权限或审批把边界锁死。65% 的省 token 数字是厂商自测，独立复测还没跟上。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
1M
:::

::: canvas 1240
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 4820 亿参数放出权重：先备好 8 张大卡
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
北京时间 12 月 29 日 00:00，Sand.ai（三呆科技）在 X 宣布 MAGI-2 基础模型「开源」：4820 亿参数的音画生成模型，每 token 激活约 270 亿，权重在 Hugging Face（sand-ai/MAGI-2），推理代码在 GitHub。它一次生成同时产出画面与声音：支持文生视频、首帧图生视频和图/视频/音频参考，16 步采样、无需 CFG，输出 540p 或 720p、25 或 12.5 fps、最长 30 秒，配 44.1kHz 立体声。

门槛写在明处：bf16 权重约 965GB、41 个分片，官方推理需要 8 张各约 240GB 显存的 GPU，每张光装权重就约 146GB，80GB 和 141GB 的常见卡装不下。许可证也不是宽松开源：MAGI 社区许可证下非商用免费，但任何营利组织的使用——包括内部评估——都要事先书面许可，用它或它的产出去训练其他模型同样不行。托管版的 1080p 也不在放出的权重里。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“权重公开，门槛也公开。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![MAGI-2 宣传图：胶片条、冲浪剪影与音频波形](assets/magi2-card-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ MAGI-2 宣传图（资料图，非本次权重实测画面）。图片来源：[Vorobeoff AI 报道配图](https://vorobeoffai.ru/articles/)，原图 1664×936。原帖见 [X @SandAI_HQ](https://x.com/SandAI_HQ/status/2137579376325886436)。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**不到 10%**　Umber Finch 覆盖的桌面账户
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**2 元**　Kimi Flash 每百万输入 token
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**965GB**　MAGI-2 权重体积
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**X 原帖写的是 open source，模型卡写的是 open-weight，两者差的就是那张许可证：个人学习、学术研究、非营利项目可以免费下载改用，公司连试用都要先拿书面许可。质量方面目前只有厂商口径和榜单旧闻，独立对比还没出来；能下载、能复测是真进步，但「人人能跑」还差 8 张大卡的距离。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
隐藏检测被拆穿
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
Flash 打开 API
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
巨型权重落地
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
开放的程度，要看边界写在哪。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[Philstar Tech 12 月 29 日 Anthropic 道歉报道](https://philstartech.com/news/2026/12/29/20917/anthropic-apologizes-claude-data-collection/)；[Sysnote 对官方帮助中心文章与逆向分析的对照](https://sysnote.net/news/anthropic-says-claude-desktop-s-umber-finch-check-ran-dec-15-27-on-under-10-of-p)；[AI Daily Insights 12 月 29 日 Kimi K3.2 Flash API 报道](https://www.aidailyinsights.cn/en/2026-12-29/12/)；[IHA Cloud 对官方公告与定价页的核对](https://ihacloud.co/blog/ai-model-news-29-december-2026)；[Sand.ai X 原帖](https://x.com/SandAI_HQ/status/2137579376325886436)；[MAGI-2 官方模型卡](https://huggingface.co/sand-ai/MAGI-2)。三张图均为真实照片、官方标志或宣传图，来源与尺寸已注于图注；Anthropic「未收集」的范围、Kimi 权重开放时间、MAGI-2 商用许可与独立质量评测，均已在正文标明未定。
:::
