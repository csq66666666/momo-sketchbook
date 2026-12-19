# CSQ666 · 个人速写簿

[公开仓库](https://github.com/csq66666666/momo-sketchbook) · 分支 `main` · [给 Muse 的交接任务](MUSE.md) · [手绘界面维护笔记](DESIGN.md)

这是一个静态多页网站。克隆后双击 `index.html` 就能浏览。**上线只发布 `dist/site.zip` 解压后的内容。** 生成和检查使用 Python 3.11+ 标准库，可以在本地完成。服务器只需提供静态文件服务。

## 初次部署

```sh
git clone --branch main https://github.com/csq66666666/momo-sketchbook.git
cd momo-sketchbook
git rev-parse HEAD
python3 tools/site.py check
python3 tools/site.py pack
```

Windows 可将 `python3` 换成 `python`。已有工作目录先查看 `git status -sb`，工作区干净且在 main 时运行 `git pull --ff-only origin main`。有本地修改或分叉时保留现场，先核对差异。GitHub 下载的源码 ZIP 需进入含 README 的目录再运行 Python 命令。

1. 记录提交号。`check` 核对生成页与源稿是否一致，校验公开文件清单、HTML 的本地 href、src、poster 以及 CSS 的本地 url。脚本动态加载的资源、外链、页内锚点和视觉效果仍需实测。`pack` 重新检查并生成发布包。命令失败就停下排查，旧包可能仍在。
2. 在空目录解压预览。以下命令以首次预览为例，后续换一个新目录，避免残留旧文件。

```sh
python3 -m zipfile -e dist/site.zip dist/preview-1
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist/preview-1
```

3. 打开 http://127.0.0.1:8000/ 。生产部署前确认目标域名、根路径或子路径、现有 Web 服务、发布权限和旧版本位置。通过已授权的连接操作。不要上传整个仓库、源码 ZIP、草稿或密钥。
4. 将发布包解压到服务器**新的版本目录**，确保该目录直接包含 `index.html`。沿用现有静态站点配置，把目标站点或指定子路径指向这个目录。默认文档为 `index.html`，子路径入口以 `/` 结尾，例如 `/blog/`。保留文件大小写和相对路径，特别是 `ParticleText.js`。允许直接访问每个 HTML，缺失路径返回 404。无需 Node 服务、数据库或单页应用兜底路由。
5. 保留旧版本与原站点配置。先预览再切换，复查实际 HTTPS 地址、证书、缓存和下方验收项。若失败，将站点指向上个版本并重新验证。首次上线没有旧版本时恢复原配置。记录新旧提交号、发布位置和回退步骤，服务器私有信息只在私下交接。

## 让 Muse 写随笔

一篇稿件对应一个 Markdown 文件。源稿放在 `content/notes/`，页面外壳在 `templates/notes.html`。目录 `notes.html`、数字花园 `garden.html` 和各篇 `note-*.html` 均由工具生成。直接修改生成页会被下次构建覆盖。

**只写草稿**时复制 [模板](templates/note.md) 到本地 `drafts/`，或在私有工作区撰写。`drafts/` 已忽略，私有配图也留在这里。公开仓库的提交历史可见，切勿提交未公开资料。`content/notes/` 里的所有 .md 都会公开，日期只用于显示和排序，不会定时发布。

**确认发布**后将定稿保存为 `content/notes/note-first-sketch.md`，文件名只使用小写英文字母、数字和单连字符，统一以 `note-` 开头。文件名决定永久地址 `note-first-sketch.html`，后续改标题保留文件名。

```md
+++
title = "一张速写的下午"
summary = "铅笔落到纸上的时候，我先画了窗边的光。"
date = 2026-12-17
stage = "萌芽"
+++

这里写正文，段落之间留一个空行。

## 小标题

![桌边的猫](hero.png)

相关内容见[作品页](works.html)。
```

- 保存为 UTF-8。头部使用 TOML，日期换成实际发布日期，格式为不带引号的 YYYY-MM-DD。按日期从新到旧排列，同日按文件名升序。三篇旧示例保留原链接和无日期状态。末篇链接回首篇。
- 支持段落、二三级标题、`- ` 无序列表、双星号加粗、行内代码、三反引号代码块、链接和单独一行的本地图片。使用简单语法，避免嵌套、表格和原始 HTML。链接支持 HTTP、HTTPS、mailto 和站内 HTML 文件。
- 路径从网站根目录写起，省略开头的斜杠。新图可放 `assets/first-sketch.webp`，同一路径逐行登记到 `tools/public.txt`。只列出可公开的静态文件，勿列生成页。图片写有意义的替代文字。

```sh
python3 tools/site.py build
python3 tools/site.py check
python3 tools/site.py pack
git status --short
git diff --check
```

`build` 会更新目录、正文、摘要、日期和下一篇，并把最新三篇写入 `index.html` 的 `<!-- latest:start -->` 与 `<!-- latest:end -->` 之间。保留这对标记，发布时一起提交首页。首页「光影拾遗」由手动精选的三张图组成，`media.html#shot-58` 指向 `assets/auroral/58.webp` 对应的大图。检查变更后将源稿、公开配图、清单和所有变动的生成页一并提交。确认有发布授权后推送，核对远端提交，再从该提交打包部署。**推送 GitHub 和服务器上线是两个独立步骤**，仓库没有配置自动部署。

撤稿时核对旧链接，移除对应 Markdown 和带生成标记的同名 HTML，再重新构建。工具发现遗留生成页会报错，不会自动删除。公开过的旧内容仍可能存在于 Git 历史中。

## 全站索引与随手翻翻

导航放大镜和 Ctrl / ⌘ + K 打开快捷搜索。输入多个词可缩小结果范围，方向键选择，回车打开，Esc 关闭。可直接搜「下雨」「随机随笔」「小猫带路」。面板右下角可打开完整索引。“随手翻翻”从当前结果随机选择一条。搜索在浏览器内完成，支持直接打开本地文件。

`search.html` 和 `catalog.js` 由 `python tools/site.py build` 生成。新增随笔、修改项目介绍或更新影像后，将重新生成的索引与源文件一同提交。作品页的 `.project` 和影像页的 `.photo`、`.film` 元素需要稳定且唯一的 `id`，方便从搜索结果定位。插画作品使用详情页链接。

## 随笔搜索与长文阅读

构建时，工具会把已发布随笔的纯文本写入 `notes.html` 供离线搜索。搜索覆盖标题、摘要和正文，多个关键词用空格隔开。长文至少有两个 `## ` 二级标题时，工具会自动生成可折叠的文章目录。阅读时间按每分钟约 300 个汉字或英文单词估算。正文比视口高出 100 像素以上时，顶部显示橙色阅读进度线。无需手工维护这些内容。

## 更新其他内容

| 任务 | 编辑入口 |
| --- | --- |
| 作品和开源项目 | 在 `works.html` 复制同类卡片，首页精选在 `index.html` 单独维护。新插画页可复制 `coffee.html`，同步调整标题、摘要、插图和上一层目录、下一件链接。 |
| 图片与短片 | 在 `media.html` 的 `.album` 内复制 `button.photo` 或 `figure.film`，更新 src、alt、说明、视频封面与时长。竖图可沿用 portrait 卡片，src 指向缩略图，data-full 指向大图，两份文件都要登记。检查图片和视频筛选。 |
| 个人介绍和联系方式 | `about.html` 维护介绍，`app.js` 内 email 当前为 `csq666@muse.ai`。GitHub 主页为 https://github.com/csq66666666 。 |
| 导航和动画 | 随笔共用 `templates/notes.html`，其余页独立维护导航。改顺序时同步 `turn.js`。动画、字体、插画坐标和许可证见 [DESIGN.md](DESIGN.md)。 |

新建手写 HTML、脚本、样式、图片或视频都要加入 `tools/public.txt`。资源文件名建议使用小写英文、数字和连字符。更新后同样执行 build、check、pack。

## 上线验收

- 手机和桌面分别查看首页、作品、随笔、影像、关于我。直接打开详情页并刷新，测试下一篇与返回目录。
- 测试开场跳过、粒子标题、拉绳昼夜切换、滚动入场、猫咪互动、GitHub 链接和联系弹窗。检查减少动态效果下的可读性。
- 检查图片放大、筛选、视频播放和拖动进度。查看浏览器控制台和网络面板，确认字体、图片、脚本、样式及视频正常加载。
- 检查发布目录只含本次清单和生成页，未包含 `.git`、`content/`、`drafts/`、`tools/` 或源码文档。
- 手机验收覆盖 320px 小屏、常见竖屏和横屏。确认导航、搜索、目录和弹窗关闭按钮容易点按。输入搜索词后旋转屏幕，检查筛选结果是否保留。打开项目预览并滚动到底部，确认仍能直接关闭。
- 触屏测试主导航横滑翻页、正文竖滑、图片灯箱内横滑换图和双指缩放，检查手势互不干扰。浏览器模拟与实体手机测试分别记录。
## 留言墙与环境音

首页底部和右下角音符都通往 [留言墙](wall.html)。文字、手绘或两者都能贴上去。手机拖动胶带，键盘聚焦便签后用方向键移动。整理、位置、本机便签和声音设置只保存在浏览器。翻纸声在翻页、查看和贴便签时播放，铅笔声配合输入和涂鸦，雨声可持续播放。三项默认关闭，均由 Web Audio 在本地合成。跨页时浏览器可能需要下一次点击才能恢复声音。

### 共享留言（可选）

双击 HTML 或仅部署静态包时使用本机模式。页面尝试读取同目录下的 `api/wall`，连接成功才提供提交审核功能。已有本机留言不会上传。若请求失败，检查网络和界面的模式提示。

共享服务和数据库不在站点压缩包内。将仓库的 `tools/wall.py` 单独放在非公开目录，使用 Python 3.11+。下面是 Linux 部署示例，路径按实际环境调整。由独立的非特权服务用户运行，数据库目录保留在版本目录之外，权限 700，并定期备份。

```sh
cd /opt/sketchbook-service
export WALL_DB=/var/lib/sketchbook/notes.sqlite3
umask 077
python3 -m venv .venv
.venv/bin/pip install gunicorn
.venv/bin/gunicorn --bind 127.0.0.1:8791 --workers 2 wall:app
```

由服务器的进程管理器保持运行并传入相同的 WALL_DB。仅本机测试可以改用 `python3 wall.py serve`。反向代理只开放同源的精确接口路径。以下示例用于根域，子目录部署时改外部 location 并保留内部 /api/wall。限速区域在 Nginx http 内声明，location 放在站点 HTTPS server 内。使用 CDN 时让接口绕过缓存，并按已有可信代理配置获取真实访客地址。

```nginx
limit_req_zone $binary_remote_addr zone=sketchwall:10m rate=12r/m;

location = /api/wall {
    limit_req zone=sketchwall burst=8 nodelay;
    limit_req_status 429;
    client_max_body_size 32k;
    proxy_pass http://127.0.0.1:8791/api/wall;
    proxy_cache off;
}
```

### 审核

在上述服务目录用同一个 WALL_DB 运行。审核文件含未公开内容，保存在私人目录，不能放进公开根目录、仓库或网站压缩包。用私密方式下载到本地浏览器查看文字和手绘。将示例编号 12 换成要操作的真实编号，确认内容和署名可以公开后才通过。删除不可撤销。

```sh
umask 077
python3 wall.py review > "$HOME/sketchbook-review.html"
python3 wall.py approve 12
python3 wall.py delete 12
```

访客只能查看最近 60 条已通过留言，每次最多 72 字、100 笔、3000 个坐标点。待审上限为 200 条。管理员需定期清理垃圾投稿。部署回退时保留数据库，移除 API 代理后刷新即恢复本机模式。

## 书桌与数字花园

- 首页河景下方可打开书桌提示、数字花园和印章册。其他页可从右下角音符菜单进入。手机提示可关闭，在同一标签页会话中记住选择。
- 双击书桌上的小猫可以请它带路。铅笔涂鸦可以下载 PNG，纸飞机从最近三篇中抽取一篇。咖啡杯与环境音面板共用雨声开关。印章和盆栽状态仅保存在本站的浏览器存储里，换设备不会同步。
- 书桌和花园交互由 `explore.js` 和 `explore.css` 维护。书桌有六枚印章，花园有一枚。
- 修改 `content/now.txt` 更新近况。随笔头部可选 `stage` 字段，取值为萌芽、生长、常青或落叶，省略时默认萌芽。执行 `python tools/site.py build` 后检查生成的 `garden.html`、全站搜索和文章。源文件不单独发布。

## 书桌的时间与天气

首页时钟和全站音符菜单都可以打开「光影与天气」。`weather.js` 在页面正文绘制前读取浏览器的本地时间和已有灯光偏好。自动模式按 06、09、17、20 时切换清晨、白昼、黄昏、深夜。拉灯固定为白昼或深夜，选择「跟随时间」恢复自动模式。旧的 `momoTheme` 昼夜偏好继续生效。

天气用本地日期和三小时区间模拟晴朗、多云和细雨，雷雨仅手动开启。无需定位、联网或密钥。天气偏好单独保存在 `sketchWeather`，雨声仍由咖啡杯和音符菜单控制。减少动态效果时停用云层移动和闪电，保留静态雨景。部署时一起更新 HTML、`weather.css`、`weather.js` 和 `app.js`。


## 可选的浏览器回归检查

本机装有 Google Chrome、Node.js 和可解析的 `playwright-core` 时，构建后从仓库根目录执行 `node tools/smoke.cjs`。需要时可在仓库外安装该依赖，并将 `NODE_PATH` 指向对应的 `node_modules`。测试使用临时浏览器环境，覆盖印章、双击小猫、推荐跳转、搜索、主题和天气。设置环境变量 `SCREENSHOTS=1` 可在 `dist/` 保存检查截图，截图不会打入发布包。

## 液态玻璃控件

影像、花园、索引、小猫向导和天气选择器支持点击、拖动与左右键。`glass.js` 负责原生页面适配，`glass.css` 提供磨砂弹窗、控件样式和无 WebGL2 时的选中态。减少动态效果时直接显示选中项。透镜和声音控件按需加载。作品卡片和纸张保持手绘样式。

右下角音符菜单的「玻璃样本册」打开 `glass-book.html`，独立展示 22 类、56 个上游演示，支持哈希深链接、切换主题和重置。演示数据仅作样例。样本册的 React 和 Tailwind 包仅在这个页面加载。网站筛选使用原版 GlassLens，音量和环境音使用 RangeSlider 与 Switch，原有静态控件保留为回退。

原版来自 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/eb79ea775ff7f099145a2731c4468dc756337fbf)，作者 Bilal Abdullah Gürşen。保留 `vendor/liquid-glass-license.txt` 和 `vendor/widget-licenses.txt`。常规发布只需要构建完毕的静态文件。更新组件时用 Node 24，在相邻的 `../liquid-glass` 放置上述提交，运行 `npm ci --prefix ui --ignore-scripts` 和 `node ui/build.mjs ../liquid-glass`。组件入口为 `ui/widgets.jsx`，演示入口为 `ui/gallery.jsx`。同步提交 vendor 产物。浏览器检查支持设置 `NO_GL=1` 验证回退路径。使用同一套 Chrome 和 playwright-core 依赖运行 `node tools/glass-test.cjs`，检查音量持久化、咖啡杯联动和样本册的分类与示例。

## 手绘与液态玻璃

导航栏的「玻璃 / 手绘」按钮切换整站布局，默认手绘。窄屏用叠层图标。浏览器用 csq-skin 记住选择，猫咪拉灯仍独立控制昼夜。首页玻璃版展示四张光影作品，手绘书桌移到下方。修改选图时同步维护 skin.js 中的 slides 和 lines，确认作品链接能打开 media.html 中对应的原图。

保留 skin.css、skin.js、glass.js 和 vendor/widgets.js。ui/widgets.jsx 使用原版 GlassCard、GlassButton、GlassTabs、GlassCounter 和 sweepPage。缺少 WebGL2 或开启减少动态效果时允许简化过渡。新增页面沿用 templates/notes.html 的主题初始化、按钮和脚本顺序。运行 node tools/skin-test.cjs 检查主题切换、跨页记忆和画廊链接，可加 NO_GL=1 检查兼容模式。

### 玻璃版内页

作品展廊、随笔预读、正文与影像滑杆、关于页工具箱由 ui/panels.jsx 生成。内容沿用原有的项目卡片、随笔数据和工具链接，保持 .project、.portfolio、.list a[data-text]、.tool-grid 的结构即可。随笔预读配图按列表顺序循环取自光影练习。正文字号用 csq-reading-size 在浏览器保存。窄屏隐藏双栏预读和缩略图滑杆。

改组件后运行 node ui/build.mjs，同时提交 vendor/widgets.js 和 vendor/panels.css。发布按 tools/public.txt 打包，确保静态资源同源可读。直接用 file 协议打开时展廊边缘采用渐隐，HTTP 服务下可用 WebGL2 显示弧面折射。检查展廊请在浏览器打开 works.html 并切换到玻璃主题，测试左右拖动、分类、原图及 GitHub 链接。
