# 手绘界面维护笔记

| 文件 | 内容 |
| --- | --- |
| index.html、about.html | 首页、个人介绍 |
| works.html、hills.html、radio.html、coffee.html | 作品目录和三件作品 |
| notes.html、note-1.html 至 note-3.html | 随笔目录和正文 |
| media.html、media.css、media.js | 影像页的全部、图片和视频筛选，以及图片放大、键盘和触屏切换 |
| sketchbook.mp4 | 由首页插画动画导出的 10 秒无声短片，1200 × 800，24 帧/秒 |
| style.css、pages.css、motion.css | 全站样式、内页布局、动画 |
| app.js、motion.js、cord.js | 联系弹窗和主题状态、插画互动、拉绳开关 |
| ParticleText.js | 由提供的 React Bits ParticleText 源码适配的原生 Canvas 首页粒子标题，参数在 settings 中 |
| idle.js | 首页和关于页的人物呼吸、前臂与画笔联动、小猫互动、纸飞机浮动与盆栽摇曳 |
| github.svg | 页头的 GitHub 个人主页图标，来自 GitHub Octicons，许可见 octicons-license.txt |
| hero.png、auroral.png | 原始素材。首页和影像封面用 assets/desk.webp（保留 1536 × 1024 以匹配动画），海边配图用 assets/seaside.webp，点击可看原图 |
| opening.js、book.css、flower.svg、river.svg | 首次开场、进度显示、小花图标、内页转场、山城线稿及手账样式 |
| turn.js | 使用浏览器跨文档视图过渡。桌面双页沿中线翻转，窄屏（≤760px）和触屏（≤960px）整页侧翻。主导航页支持横滑。浏览器不支持或取消跨页动画时，改用手绘墨线和轻微平移。系统减少动态效果时直接切换。 |
| hills.svg、radio.svg、coffee.svg | 插画成稿。对应的 -line.svg 是由成稿提取的线条版 |

## 自定义

- 个人介绍、开源项目与工具箱依据 GitHub 主页和仓库说明手动整理，未自动同步。插画和随笔仍是示例。全站联系邮箱由 `app.js` 中的 `email` 常量统一设置。
- 首页开场按字体、页面结构和首屏图片就绪进度绘制山城及纸飞机航线。保持 #cover 和 opening.js 在首页 header 之前，避免网络较慢时先露出正文。同一会话自动播放一次，可用 Esc 跳过、页脚重播。启用系统减少动态效果后跳过开场。插画对比条支持拖动和键盘方向键。
- `motion.js` 中的 `watchSketchbook` 按元素离开的方向重播滚动入场效果，卡片、编号圈线、插画和文字的动画在 `motion.css` 中。新增内容时沿用相应的卡片或正文样式即可。
- 随笔页共用 templates/notes.html，其余页面分别维护页头和导航。新增插画作品时，复制对应详情页，更新标题、正文、目录链接和下一篇链接。首页精选作品单独维护。
- 插画眼睛、纸飞机和小猫的交互位置与原图对应。更换主图后检查 `motion.js`、`motion.css` 和 `style.css` 中的坐标。
- `idle.js` 使用 1536 × 1024 原图坐标定义各部位的轮廓和转轴。更换插画时请重新标定这些区域，或移除首页和关于页对该脚本的引用。系统开启“减少动态效果”时显示静态原图。
- `strokes` 的每行依次是秒数、笔尖横坐标、纵坐标和抬笔高度。`sleep()` 控制猫的呼吸和耳朵，`pet()` 响应鼠标或触摸。插画离开视口后会暂停绘制。
- 本地字体为 Caveat 和 ZCOOL KuaiLe 子集。新增文字缺字时会使用系统字体。字体许可见 caveat-license.txt 和 zcoolkuaile-license.txt。
- 修改首页标题时，请同步编辑 `index.html` 中 `.particle-title button` 的文字和无障碍标签。按钮末尾的 `span` 包裹橙色名字。点击或按 Enter 可触发散开。系统开启“减少动态效果”时显示静态标题。
- `ParticleText.js` 中的 `density` 是采样间距，数值越小粒子越密。字形按 `letters` 中的比例逐字放大，倾角由 `motion.css` 中的 `--tilt` 控制。`cord.js` 用九段绳索模拟日月小猫挂件。横向拖动或上提可以摆弄绳子，下拉松开或轻点会让小猫翻面、切换昼夜。

提交前建议检查桌面和手机布局、导航链接、拉绳昼夜切换和联系弹窗。

导航在翻页前只打开一次目标文档。保留页面头部的 rel="expect" 和文末的 #book-ready 标记，确保页面结构就绪后才采集翻页画面。book.css 控制翻页透视和光影，turn-in 阻止落页时重新播放开场动画。

## 项目预览和山城夜景

- 作品页的每个 .project 包含预览按钮和独立的仓库链接。按钮中的 .project-print 支持一张图或多张图。影像缩略图按 -small.webp 文件名约定载入大图，手机弹窗按纵向展示多张作品。
- assets/projects/arm.png 来自 ros2-moveit2-arm-control-tutorial 的 image-20260618162239838.png，stm.jpg 来自 vscode-stm32 的 docs/images/overview.jpg。balance.svg 是起立过程示意图。更换真实演示素材时同步更新说明与 tools/public.txt。
- 首页 .river-lights 使用与 river.svg 相同的 1200 × 128 坐标。更新山城图时在 book.css 同步调整两层的移动端裁切。开启减少动态效果后，夜灯保持常亮。

## 桌面机械臂与相纸

首页「开源项目」旁的 #desk-arm 由 arm.js 绘制，采用三维坐标正交投影和两段连杆逆运动学。这是可交互的装饰模型，项目截图仍在作品页。移动鼠标可转动底座，点击、触摸或按回车切换举起和放下。离开视口或动作结束后停止逐帧绘制。减少动态效果模式下直接切换姿态。

motion.js 和 book.css 为 .pins a 和 .project-cover 提供随鼠标移动的透视及局部反光。触屏只在按下时反馈，保留原有点击和滑动手势。
