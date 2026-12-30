+++
title = "12 月 29 日 AI 大事：S6000 正式亮相算力三倍，Gemini 4 代码圣诞被窃，腿式机器人出口要领许可"
summary = "12 月 29 日，摩尔线程在 MUSA 开发者大会正式发布旗舰 GPU MTT S6000，官方称 AI 算力是上一代 3 倍、256 卡超节点 C256 已亮相，京东正在测试并计划明年共建十万卡集群，但新品仍未形成销售收入；Google 同日披露圣诞期间入侵者利用员工凭证漏洞进入隔离测试环境，窃走 Gemini 4 Hydrogen 与 Carbon 的代码副本，是否含权重未说明；商务部、海关总署第 63 号公告同日生效，达到重量、速度等任一门槛的腿式机器人出口须先领许可，合规申请将获批。"
date = 2026-12-30
stage = "萌芽"
+++

::: canvas 880
@pin x=0 y=0 w=78 r=-1 z=5 kind=tape
**CSQ666 速写簿 · 科技特辑**　2026 年 12 月 29 日 · 第 19 期
@pin x=0 y=7 w=40 r=-1.5 z=4 kind=lede
昨天的三件，一件把国产算力推上台前，一件把前沿模型的代码安全摆上桌面，一件给腿式机器人出海加了一道许可闸。共同点是边界都写得很清楚：参数是厂商口径、被窃范围还没交代完、管制是许可不是禁令。
@pin x=42 y=13 w=58 r=1.6 z=2 kind=image
![摩尔线程发布会舞台：MTT C256 超节点机柜与演讲者](assets/moore-threads-c256-2026.webp)
@pin x=56 y=55 w=44 r=-1 z=3 kind=caption
▲ 12 月 29 日摩尔线程 MUSA 开发者大会舞台与 MTT C256。图片来源：[爱范儿 12 月 29 日报道配图](https://www.ifanr.com/1705261)，原图 1600×890。
@pin x=0 y=46 w=30 r=2 z=1 kind=number
19
@pin x=0 y=68 w=31 r=-2 z=3 kind=note
**12 月 29 日上午**　摩尔线程正式发布 MTT S6000，AI 算力自报为上一代 3 倍。
@pin x=34 y=74 w=31 r=1.5 z=3 kind=note
**12 月 29 日**　Google 披露 Gemini 4 两款模型代码在圣诞期间被窃走副本。
@pin x=67 y=71 w=33 r=-1.5 z=3 kind=note
**12 月 29 日**　腿式机器人出口管制第 63 号公告正式生效，达门槛须领许可。
:::

::: canvas 1240
@pin x=64 y=0 w=36 r=3 z=1 kind=number
01
@pin x=0 y=3 w=72 r=-1.2 z=4 kind=title
## 从公告到实物：S6000 算力三倍
@pin x=0 y=18 w=45 r=.6 z=3 kind=text
先说清和第 17 期的关系：12 月 28 日写的是摩尔线程「拟发布」的公告，当时没有参数；12 月 29 日上午，产品在北京 MUSA 开发者大会上正式亮相，参数和客户进展是这次的新信息。旗舰 GPU MTT S6000 原生支持 FP4 到 FP64 全精度，官方称 AI 算力是上一代 S5000 的 3 倍，显存容量 1.8 倍、显存带宽 2.7 倍、互联带宽 1.7 倍、能效比 1.5 倍。16 颗 S6000 组成的服务器 SGX6000H 拥有 2.3TB 显存，官方称大模型训练性能是上一代服务器的 5 倍；256 颗组成的液冷超节点 C256 面向十万亿参数模型训练，夸娥 3.0 方案最多扩展到十万张 GPU。推理侧还有 192GB 显存的 MTT T1000。

客户也有了名字：京东集团技术委员会主席曹鹏在会上表示，京东正在测试 S6000，并计划在 2027 年与摩尔线程共同建设十万卡级智算集群。公司还展示了国产晶圆，称「庐山」工程贯穿设计、制造、封测到整机集群。
@pin x=50 y=16 w=50 r=-2 z=5 kind=quote
“参数上台，收入还没上台。”
@pin x=50 y=27 w=50 r=1.8 z=2 kind=image
![摩尔线程发布会：MTT C256 超节点](assets/moore-threads-c256-2026.webp)
@pin x=54 y=58 w=46 r=-1 z=3 kind=caption
▲ MTT C256 发布现场。图片来源：[爱范儿 12 月 29 日报道配图](https://www.ifanr.com/1705261)，原图 1600×890。
@pin x=2 y=82 w=96 r=-.8 z=3 kind=note
**说清边界：**3 倍、5 倍、十万卡都是摩尔线程官方口径，独立基准尚未公布；公司公告同时写明新产品尚处客户技术对接与订单沟通阶段、尚未形成销售收入，价格与交付日期未公布。京东的十万卡是「计划」，不是已签订单或已建成集群。
:::

::: canvas 1400
@pin x=0 y=0 w=34 r=-3 z=1 kind=number
02
@pin x=28 y=2 w=72 r=1 z=4 kind=title
## 圣诞夜进测试环境：Gemini 4 代码被复制
@pin x=0 y=20 w=45 r=-1 z=3 kind=text
12 月 29 日，Google 公开披露一起圣诞期间的入侵：12 月 24 日至 25 日，未知攻击者利用一个涉及员工凭证的漏洞，进入托管 Gemini 模型的独立云测试环境，取得了两款已广泛可用模型——Gemini 4 Hydrogen 与 Gemini 4 Carbon——的代码副本。披露由 Google 安全工程副总裁 Heather Adkins 与 Google Cloud 首席信息安全官 Chris Betz 署名；母公司 Alphabet 同日向美国证券交易委员会提交了重大网络安全事件报告。

Google 称已阻断攻击者对该测试环境的访问，调查未发现模型被篡改、内部人员参与，也未发现客户、用户或训练数据被未授权访问，并称没有证据表明其他模型（包括未发布的下一代模型）被触及。公司正与执法部门合作调查，并把此事放在一波针对 AI 公司的访问、蒸馏与代码窃取尝试的背景下。
@pin x=54 y=18 w=46 r=2.5 z=5 kind=quote
“代码被复制，范围还没说完。”
@pin x=56 y=29 w=44 r=-1.5 z=2 kind=image
![Google 山景城园区航拍：带太阳能屋顶的办公楼群](assets/google-campus-2026.webp)
@pin x=56 y=62 w=42 r=1 z=3 kind=caption
▲ 资料图：Google 山景城园区。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Google_Campus,_Mountain_View,_CA.jpg)，摄影 Austin McKinley，原图 5356×3013。
@pin x=0 y=72 w=48 r=.7 z=3 kind=note
**没定的事：**Google 只说「代码副本」，没有说明具体内容与规模，也没有说明是否包括模型权重——这直接决定窃取的严重程度：只有推理或服务代码，与能独立复现模型的权重，是两回事。攻击者身份、凭证漏洞的细节同样未披露。「未触及用户与训练数据」是公司调查结论，外部尚无法核对。
@pin x=54 y=82 w=46 r=-1 z=3 kind=number
4
:::

::: canvas 1240
@pin x=66 y=0 w=34 r=2 z=1 kind=number
03
@pin x=0 y=3 w=68 r=-1 z=4 kind=title
## 20 公里/小时起：腿式机器人出口领许可
@pin x=0 y=17 w=45 r=.8 z=3 kind=text
12 月 29 日，商务部、海关总署 2026 年第 63 号公告正式实施，对部分腿式机器人相关物项实施出口管制，两用物项出口管制清单同步更新。整机按指标触发，任一命中即受管：足式机器人含电池总重达 80 公斤（或不含电池 65 公斤）、能在 55℃ 以上或 -30℃ 以下稳定工作、具备电台或卫星通讯、最大速度达 20 公里/小时、续航达 15 公里、跳跃达 60 厘米或攀越达 30 厘米。轮足机器人的重量、温度、通讯条件相同，性能门槛更高：速度 25 公里/小时、续航 25 公里、跳跃 100 厘米、攀越 80 厘米。能拼接成受控整机的腿式机器人也在范围内；不能拼接的单足、双足机器人不在整机管制之列。

管制不止整机：专为受控整机设计、扭矩大于 200 牛·米且扭矩密度大于 100 牛·米/公斤的一体化关节，机器人操作系统、虚拟仿真等软件，以及灵巧手、多机协同等十类技术都在清单上，基础研究的运动与作业控制技术除外。
@pin x=52 y=16 w=48 r=-1.8 z=5 kind=quote
“是许可闸，不是封门。”
@pin x=56 y=28 w=44 r=1.5 z=3 kind=image
![东京展会舞台上的宇树 G1 人形机器人与 Go2 四足机器人](assets/legged-robots-tokyo-2026.webp)
@pin x=56 y=70 w=42 r=1 z=3 kind=caption
▲ 资料图：2025 年东京 Japan Mobility Show 舞台上的宇树 G1（左）与 Go2（右）。图片来源：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Japan-Mobility-Show-2025-RuinDig_0567.jpg)，摄影 RuinDig/Yuki Uchida，CC BY 4.0，原图 3840×2160。
@pin x=0 y=78 w=31 r=-2 z=3 kind=note
**3 倍**　S6000 自报 AI 算力提升
@pin x=34 y=82 w=31 r=1.5 z=3 kind=note
**12 月 24–25 日**　Gemini 测试环境入侵时间
@pin x=69 y=78 w=31 r=-1 z=3 kind=note
**80 公斤**　足式机器人整机管制门槛之一
@pin x=2 y=94 w=96 r=.6 z=3 kind=note
**说清边界：**这是许可制而非禁令——出口经营者向国务院商务主管部门申请许可，商务部发言人表示对符合规定的申请予以批准。报关时受控物项须注明「属于两用物项」与管制编码，参数接近但不受控的也要申报参数，海关存疑期间货物不予放行。轻型民用产品大多达不到门槛，受影响的主要是重载、高性能机型与相关技术出口。
:::

::: canvas 660
@pin x=0 y=0 w=52 r=-1.5 z=4 kind=title
## 记下这一天
@pin x=0 y=20 w=50 r=-2.5 z=3 kind=scribble
S6000 正式亮相
@pin x=50 y=32 w=50 r=2 z=3 kind=scribble
Gemini 代码被窃
@pin x=14 y=48 w=52 r=-1 z=3 kind=scribble
机器人出口领许可
@pin x=54 y=58 w=46 r=1.2 z=4 kind=quote
算力、代码、机器，都在划边界。
@pin x=0 y=78 w=100 r=0 z=2 kind=caption
来源：[爱范儿 12 月 29 日摩尔线程发布报道](https://www.ifanr.com/1705261)；[同花顺 12 月 29 日 S6000 与十万卡集群报道](https://news.10jqka.com.cn/20261229/c683399301.shtml)；[The Hacker News 12 月 29 日 Google 披露报道](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)；[CNMD News 12 月 29 日第 63 号公告生效报道](https://www.cnmdnews.com/index.php/2026/12/29/cnmd-20261229-59/?lang=en)。三张图均为真实照片，来源、作者与尺寸已注于图注；S6000 性能为厂商口径、Gemini 被窃代码是否含权重、机器人许可审批尺度，均已在正文标明未定。
:::
