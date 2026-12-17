# Momo · 个人速写簿

手绘风个人网站，使用原生 HTML、CSS 和 JavaScript。插画、字体和脚本均保存在仓库内，无需安装依赖或构建。

## 继续编辑

在编辑器中克隆本仓库，打开项目根目录。双击 `index.html` 即可浏览。也可以在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1`，访问 http://127.0.0.1:8000/ 预览。

| 文件 | 内容 |
| --- | --- |
| index.html、about.html | 首页、个人介绍 |
| works.html、hills.html、radio.html、coffee.html | 作品目录和三件作品 |
| notes.html、note-1.html 至 note-3.html | 随笔目录和正文 |
| style.css、pages.css、motion.css | 全站样式、内页布局、动画 |
| app.js、motion.js、cord.js | 联系弹窗和主题状态、插画互动、拉绳开关 |
| ParticleText.js | 由提供的 React Bits ParticleText 源码适配的原生 Canvas 首页粒子标题，参数在 settings 中 |
| idle.js | 首页和关于页的人物呼吸、前臂与画笔联动、小猫互动、纸飞机浮动与盆栽摇曳 |
| github.svg | 页头的 GitHub 个人主页图标，来自 GitHub Octicons，许可见 octicons-license.txt |
| hero.png、三个 SVG 文件 | 首页插画与作品图 |

## 自定义

- 阿墨、Momo、作品与随笔均为示例内容。请在 HTML 文件中更换个人资料，并在 `app.js` 中将 `hello@example.com` 改为公开联系邮箱。
- 每页有独立的页头和导航。新增作品或随笔时，复制对应详情页，更新标题、正文、目录链接和下一篇链接。首页精选作品单独维护。
- 插画眼睛、纸飞机和小猫的交互位置与原图对应。更换主图后检查 `motion.js`、`motion.css` 和 `style.css` 中的坐标。
- `idle.js` 使用 1536 × 1024 原图坐标定义各部位的轮廓和转轴。更换插画时请重新标定这些区域，或移除首页和关于页对该脚本的引用。系统开启“减少动态效果”时显示静态原图。
- `strokes` 的每行依次是秒数、笔尖横坐标、纵坐标和抬笔高度。`sleep()` 控制猫的呼吸和耳朵，`pet()` 响应鼠标或触摸。插画离开视口后会暂停绘制。
- 本地字体为 Caveat 和 ZCOOL KuaiLe 子集。新增文字缺字时会使用系统字体。字体许可见 caveat-license.txt 和 zcoolkuaile-license.txt。
- 修改首页标题时，请同步编辑 `index.html` 中 `.particle-title button` 的文字和无障碍标签。按钮末尾的 `span` 包裹橙色名字。点击或按 Enter 可触发散开。系统开启“减少动态效果”时显示静态标题。
- `ParticleText.js` 中的 `density` 是采样间距，数值越小粒子越密。`cord.js` 用九段绳索和带重量的小球模拟拉绳。横向拖动或上提可以摆弄绳子，下拉松开或轻点可以切换昼夜。

提交前建议检查桌面和手机布局、导航链接、拉绳昼夜切换和联系弹窗。
