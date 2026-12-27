# winzipsdo.github.io

Neal Zheng 的个人主页：<https://winzipsdo.github.io/>

内容是我在 GitHub 上置顶的几个仓库（配截图和动图），外加一块原来就有的“发呆”歌词区。样式参照 [Kami](https://github.com/tw93/Kami)：暖色纸底、唯一的墨蓝强调色、衬线字体承担层级、暖灰、不用硬阴影。

## 零依赖

纯 HTML、CSS 和原生 JavaScript：没有 `package.json`，没有 `node_modules`，没有构建步骤，也不加载任何第三方脚本、字体或统计代码。推到 `master` 分支，GitHub Pages 直接发布仓库根目录。

## 目录

```
index.html          主页
bom.html            浏览器信息页（视口、屏幕、navigator、location）
404.html            GitHub Pages 的 404 页面
assets/css/style.css  全部样式，顶部是 Kami 的颜色变量和深色主题
assets/js/data.js   置顶项目、界面文案（中英）
assets/js/songs.js  发呆用的歌词
assets/js/main.js   语言/主题切换、渲染项目、GitHub 实时数据、新加坡时间、歌词轮播
assets/media/       项目配图：.webp 截图、.mp4 动图（静音循环）、og.jpg 分享大图
assets/img/avatar.png  页眉小头像（从 share-img.jpg 裁出来的 64×64）
favicon.ico, share-img.jpg  图标与分享图
.nojekyll           让 GitHub Pages 跳过 Jekyll，原样发布
```

## 本地预览

直接双击 `index.html` 就能看（脚本不是 ES module，`file://` 下也能跑）。如果想要和线上一致的环境：

```sh
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 改置顶项目

GitHub 没有不登录就能读“置顶仓库”的公开接口，所以列表是手写的。换了置顶之后要改这几处：

1. `assets/js/data.js` 的 `PROJECTS`：顺序就是页面上的顺序，每一项的中英文案都在里面。
2. 同一个文件 `I18N` 里的 `hero.lede` 和 `meta.description`（中英各一份）：这两句概括了现在的几个项目。
3. `index.html` 里对应的英文原文（`hero.lede` 那段和 `<meta name="description">`），以及 `#projects-fallback` 列表（没有 JS 时显示）。

### 配图

每个项目的 `media` 指定场景底色（`scene`，对应 `style.css` 的 `.stage--*`）和里面的截图。换了产品截图后，用同名文件覆盖 `assets/media/` 里的就行。

- 截图存成 `.webp`；动图转成 H.264 `.mp4`，比 GIF 小得多，另配一张同名 `.webp` 当封面。
- 动图滚动到了才下载和播放，每块都有暂停按钮；开启“减少动态效果”时默认不播。
- 首屏拼图写在 `index.html` 的 `.desk` 里，每块屏幕链接到下面对应的项目。换了项目，这里也要改。
- `og.jpg`（1200×630）是首屏的截图，首屏大改后重新截一张。

`stars`、`forks`、`pushedAt` 只是兜底值：页面打开时会请求 `api.github.com/repos/winzipsdo/<repo>` 拿最新数字，结果在 `localStorage` 里缓存一小时（未登录的 API 每小时只有 60 次额度）；请求失败就显示兜底值。

## 小功能

- 中英文切换：默认跟随浏览器语言，选择会记在 `localStorage`。
- 浅色/深色主题：默认跟随系统；手动切换成和系统不同的主题时才会记住。
- 歌词每 6 秒换一句；鼠标停在歌词上、页面在后台或歌词不在屏幕里时暂停，也可以手动暂停。开启“减少动态效果”时不做淡入淡出。
- 脚本加载失败或禁用 JS 时，仍然显示英文内容和一份简单的项目链接列表。
