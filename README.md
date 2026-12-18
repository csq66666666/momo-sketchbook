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

一篇稿件对应一个 Markdown 文件。源稿放在 `content/notes/`，页面外壳在 `templates/notes.html`。目录 `notes.html` 和各篇 `note-*.html` 均由工具生成。直接修改生成页会被下次构建覆盖。

**只写草稿**时复制 [模板](templates/note.md) 到本地 `drafts/`，或在私有工作区撰写。`drafts/` 已忽略，私有配图也留在这里。公开仓库的提交历史可见，切勿提交未公开资料。`content/notes/` 里的所有 .md 都会公开，日期只用于显示和排序，不会定时发布。

**确认发布**后将定稿保存为 `content/notes/note-first-sketch.md`，文件名只使用小写英文字母、数字和单连字符，统一以 `note-` 开头。文件名决定永久地址 `note-first-sketch.html`，后续改标题保留文件名。

```md
+++
title = "一张速写的下午"
summary = "铅笔落到纸上的时候，我先画了窗边的光。"
date = 2026-12-17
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

导航放大镜和 Ctrl / ⌘ + K 打开全站索引。输入多个词可缩小结果范围，方向键选择，回车打开，Esc 清空。“随手翻翻”从当前结果随机选择一条。搜索在浏览器内完成，支持直接打开本地文件。

`search.html` 由 `python tools/site.py build` 生成。新增随笔、修改项目介绍或更新影像后，将重新生成的索引与源文件一同提交。作品页的 `.project` 和影像页的 `.photo`、`.film` 元素需要稳定且唯一的 `id`，方便从搜索结果定位。插画作品使用详情页链接。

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
